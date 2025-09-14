#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Финансовая утилита для анализа данных клиентов и рекомендации продуктов
"""

import argparse
import glob
import json
import logging
import os
import sys
from datetime import datetime, timedelta
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import numpy as np
import pandas as pd

# Настройка логирования
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[logging.StreamHandler(sys.stdout)]
)
logger = logging.getLogger(__name__)

# Конфигурация курсов валют (ISO -> KZT)
FX_RATES = {
    'KZT': 1.0,
    'USD': 450.0,
    'EUR': 490.0,
    'RUB': 4.8,
    'CNY': 62.0,
    'GBP': 570.0
}

# Продукты и их конфигурация
PRODUCTS_CONFIG = {
    'travel_card': {
        'name': 'Карта для путешествий',
        'categories': ['Путешествия', 'Такси', 'Авиабилеты', 'Отели', 'Аренда авто'],
        'cashback_rate': 0.04
    },
    'premium_card': {
        'name': 'Премиальная карта',
        'cashback_rates': {1000000: 0.02, 6000000: 0.03, float('inf'): 0.04},
        'monthly_cap': 100000,
        'commission_savings': 0.005,
        'relevant_types': ['atm_withdrawal', 'card_out', 'p2p_out']
    },
    'credit_card': {
        'name': 'Кредитная карта',
        'top_categories_rate': 0.10,
        'online_categories': ['Играем дома', 'Доставка еды', 'Смотрим дома', 'Онлайн-покупки'],
        'online_rate': 0.10
    },
    'fx_exchange': {
        'name': 'FX-обмен',
        'spread_savings': 0.005
    },
    'cash_loan': {
        'name': 'Кредит наличными',
        'relevant_categories': ['Ремонт', 'Мебель', 'loan_payment_out'],
        'deficit_threshold': 0.20
    },
    'deposits': {
        'multicurrency': {'name': 'Мультивалютный депозит', 'rate': 0.145},
        'savings': {'name': 'Сберегательный депозит', 'rate': 0.165},
        'accumulative': {'name': 'Накопительный депозит', 'rate': 0.155}
    },
    'investments': {
        'name': 'Инвестиции',
        'commission': 0.0,
        'relevant_categories': ['invest_']
    },
    'gold': {
        'name': 'Золото',
        'relevant_categories': ['gold_']
    }
}

class FinancialAnalyzer:
    """Основной класс для анализа финансовых данных клиентов"""
    
    def __init__(self, data_path: str):
        self.data_path = Path(data_path)
        self.profiles_df = None
        self.transactions_df = None
        self.transfers_df = None
        self.analysis_period_months = 3
        
    def load_data(self, profiles_pattern: str = "*profile*.csv", 
                  transactions_pattern: str = "*transact*.csv",
                  transfers_pattern: str = "*transfer*.csv") -> bool:
        """Загрузка данных из CSV файлов"""
        try:
            # Загрузка профилей клиентов
            profile_files = list(self.data_path.glob(profiles_pattern))
            if not profile_files:
                profile_files = list(self.data_path.glob("clients.csv"))
            
            if not profile_files:
                logger.error(f"Файлы профилей не найдены по маске: {profiles_pattern}")
                return False
                
            self.profiles_df = pd.read_csv(profile_files[0])
            logger.info(f"Загружено {len(self.profiles_df)} профилей клиентов")
            
            # Загрузка транзакций
            transaction_files = list(self.data_path.glob(transactions_pattern))
            if not transaction_files:
                logger.error(f"Файлы транзакций не найдены по маске: {transactions_pattern}")
                return False
                
            transactions_list = []
            for file in transaction_files:
                df = pd.read_csv(file)
                transactions_list.append(df)
            
            self.transactions_df = pd.concat(transactions_list, ignore_index=True)
            logger.info(f"Загружено {len(self.transactions_df)} транзакций")
            
            # Загрузка переводов
            transfer_files = list(self.data_path.glob(transfers_pattern))
            if not transfer_files:
                logger.error(f"Файлы переводов не найдены по маске: {transfers_pattern}")
                return False
                
            transfers_list = []
            for file in transfer_files:
                df = pd.read_csv(file)
                transfers_list.append(df)
                
            self.transfers_df = pd.concat(transfers_list, ignore_index=True)
            logger.info(f"Загружено {len(self.transfers_df)} переводов")
            
            return True
            
        except Exception as e:
            logger.error(f"Ошибка при загрузке данных: {e}")
            return False
    
    def normalize_data(self) -> bool:
        """Нормализация и очистка данных"""
        try:
            # Нормализация дат и конвертация валют для транзакций
            if self.transactions_df is not None:
                self.transactions_df = self._normalize_dates_and_currency(self.transactions_df)
                
            # Нормализация дат и конвертация валют для переводов
            if self.transfers_df is not None:
                self.transfers_df = self._normalize_dates_and_currency(self.transfers_df)
                
            # Фильтрация по периоду (последние 3 месяца)
            self._filter_by_period()
            
            return True
            
        except Exception as e:
            logger.error(f"Ошибка при нормализации данных: {e}")
            return False
    
    def _normalize_dates_and_currency(self, df: pd.DataFrame) -> pd.DataFrame:
        """Нормализация дат и конвертация валют"""
        # Нормализация дат
        df['date'] = pd.to_datetime(df['date'], errors='coerce')
        df = df.dropna(subset=['date'])
        
        # Обработка пропусков в amount и currency
        initial_count = len(df)
        df = df.dropna(subset=['amount', 'currency'])
        dropped_count = initial_count - len(df)
        if dropped_count > 0:
            logger.warning(f"Исключено {dropped_count} записей с пропусками в amount/currency")
        
        # Конвертация валют в KZT
        df['amount_kzt'] = df.apply(self._convert_to_kzt, axis=1)
        df = df.dropna(subset=['amount_kzt'])
        
        return df
    
    def _convert_to_kzt(self, row) -> Optional[float]:
        """Конвертация суммы в KZT"""
        currency = row['currency']
        amount = row['amount']
        
        if currency in FX_RATES:
            return amount * FX_RATES[currency]
        else:
            logger.warning(f"Неизвестная валюта: {currency}, строка пропущена")
            return None
    
    def _filter_by_period(self):
        """Фильтрация данных по периоду (последние 3 месяца)"""
        # Определение максимальной даты
        max_date_trans = self.transactions_df['date'].max() if not self.transactions_df.empty else None
        max_date_transfers = self.transfers_df['date'].max() if not self.transfers_df.empty else None
        
        max_date = max(filter(None, [max_date_trans, max_date_transfers]))
        start_date = max_date - timedelta(days=90)  # Примерно 3 месяца
        
        logger.info(f"Анализ данных за период: {start_date.date()} - {max_date.date()}")
        
        # Фильтрация транзакций
        if not self.transactions_df.empty:
            self.transactions_df = self.transactions_df[
                self.transactions_df['date'] >= start_date
            ]
            
        # Фильтрация переводов
        if not self.transfers_df.empty:
            self.transfers_df = self.transfers_df[
                self.transfers_df['date'] >= start_date
            ]
    
    def analyze_clients(self) -> List[Dict]:
        """Анализ клиентов и расчет выгоды по продуктам"""
        results = []
        
        for _, client in self.profiles_df.iterrows():
            client_code = client['client_code']
            client_analysis = self._analyze_client(client_code, client)
            results.append(client_analysis)
            
        return results
    
    def _analyze_client(self, client_code: int, client_profile: pd.Series) -> Dict:
        """Анализ отдельного клиента"""
        # Получение данных клиента
        client_transactions = self.transactions_df[
            self.transactions_df['client_code'] == client_code
        ] if not self.transactions_df.empty else pd.DataFrame()
        
        client_transfers = self.transfers_df[
            self.transfers_df['client_code'] == client_code
        ] if not self.transfers_df.empty else pd.DataFrame()
        
        # Расчет выгоды по каждому продукту
        benefits = {}
        benefits['travel_card'] = self._calculate_travel_card_benefit(client_transactions)
        benefits['premium_card'] = self._calculate_premium_card_benefit(
            client_transactions, client_transfers, client_profile
        )
        benefits['credit_card'] = self._calculate_credit_card_benefit(client_transactions)
        benefits['fx_exchange'] = self._calculate_fx_exchange_benefit(client_transfers)
        benefits['cash_loan'] = self._calculate_cash_loan_benefit(
            client_transactions, client_transfers
        )
        benefits['deposits'] = self._calculate_deposits_benefit(
            client_transactions, client_profile
        )
        benefits['investments'] = self._calculate_investments_benefit(client_transactions)
        benefits['gold'] = self._calculate_gold_benefit(client_transactions)
        
        # Сортировка по выгоде и выбор топ-4
        sorted_benefits = sorted(benefits.items(), key=lambda x: x[1], reverse=True)
        top4 = sorted_benefits[:4]
        best_product = top4[0][0] if top4 else 'deposits'
        
        return {
            'client_code': client_code,
            'client_profile': client_profile,
            'benefits': benefits,
            'top4': top4,
            'best_product': best_product,
            'transactions': client_transactions,
            'transfers': client_transfers
        }
    
    def _calculate_travel_card_benefit(self, transactions: pd.DataFrame) -> float:
        """Расчет выгоды по карте для путешествий"""
        if transactions.empty:
            return 0.0
            
        travel_categories = PRODUCTS_CONFIG['travel_card']['categories']
        travel_spend = transactions[
            transactions['category'].isin(travel_categories)
        ]['amount_kzt'].sum()
        
        return travel_spend * PRODUCTS_CONFIG['travel_card']['cashback_rate']
    
    def _calculate_premium_card_benefit(self, transactions: pd.DataFrame, 
                                      transfers: pd.DataFrame, 
                                      profile: pd.Series) -> float:
        """Расчет выгоды по премиальной карте"""
        if transactions.empty:
            return 0.0
            
        # Определение ставки кешбэка на основе баланса
        avg_balance = profile.get('avg_monthly_balance_KZT', 0)
        cashback_rate = 0.02  # По умолчанию
        
        for threshold, rate in PRODUCTS_CONFIG['premium_card']['cashback_rates'].items():
            if avg_balance < threshold:
                cashback_rate = rate
                break
        
        # Расчет кешбэка с учетом кэпа
        total_spend = transactions['amount_kzt'].sum()
        cashback = min(total_spend * cashback_rate, 
                      PRODUCTS_CONFIG['premium_card']['monthly_cap'])
        
        # Экономия на комиссиях
        if not transfers.empty:
            relevant_transfers = transfers[
                transfers['type'].isin(PRODUCTS_CONFIG['premium_card']['relevant_types'])
            ]
            commission_savings = relevant_transfers['amount_kzt'].sum() * \
                               PRODUCTS_CONFIG['premium_card']['commission_savings']
        else:
            commission_savings = 0
            
        return cashback + commission_savings
    
    def _calculate_credit_card_benefit(self, transactions: pd.DataFrame) -> float:
        """Расчет выгоды по кредитной карте"""
        if transactions.empty:
            return 0.0
            
        # Топ-3 категории по тратам
        category_spend = transactions.groupby('category')['amount_kzt'].sum()
        top3_categories = category_spend.nlargest(3).index.tolist()
        top3_spend = category_spend.nlargest(3).sum()
        
        # Онлайн-сервисы
        online_categories = PRODUCTS_CONFIG['credit_card']['online_categories']
        online_spend = transactions[
            transactions['category'].isin(online_categories)
        ]['amount_kzt'].sum()
        
        benefit = (top3_spend * PRODUCTS_CONFIG['credit_card']['top_categories_rate'] + 
                  online_spend * PRODUCTS_CONFIG['credit_card']['online_rate'])
        
        return benefit
    
    def _calculate_fx_exchange_benefit(self, transfers: pd.DataFrame) -> float:
        """Расчет выгоды по FX-обмену"""
        if transfers.empty:
            return 0.0
            
        # FX-оборот (переводы в валюте, отличной от KZT)
        fx_transfers = transfers[transfers['currency'] != 'KZT']
        fx_turnover = fx_transfers['amount_kzt'].sum()
        
        return fx_turnover * PRODUCTS_CONFIG['fx_exchange']['spread_savings']
    
    def _calculate_cash_loan_benefit(self, transactions: pd.DataFrame, 
                                   transfers: pd.DataFrame) -> float:
        """Расчет релевантности кредита наличными"""
        # Проверка дефицита кэша
        total_expenses = transactions['amount_kzt'].sum()
        total_income = transfers[transfers['direction'] == 'in']['amount_kzt'].sum()
        
        deficit_condition = (total_expenses > total_income * 
                           (1 + PRODUCTS_CONFIG['cash_loan']['deficit_threshold']))
        
        # Проверка релевантных категорий
        relevant_categories = PRODUCTS_CONFIG['cash_loan']['relevant_categories']
        has_relevant_spending = any(
            cat in transactions['category'].values or 
            cat in transfers['type'].values 
            for cat in relevant_categories
        )
        
        return 1.0 if (deficit_condition or has_relevant_spending) else 0.0
    
    def _calculate_deposits_benefit(self, transactions: pd.DataFrame, 
                                  profile: pd.Series) -> float:
        """Расчет выгоды по депозитам"""
        avg_balance = profile.get('avg_monthly_balance_KZT', 0)
        total_spend = transactions['amount_kzt'].sum() if not transactions.empty else 0
        
        free_cash = max(avg_balance - 0.3 * total_spend, 0)
        
        # Выбор типа депозита (упрощенная логика)
        deposit_rate = PRODUCTS_CONFIG['deposits']['savings']['rate']  # По умолчанию сберегательный
        
        return free_cash * deposit_rate / 12  # Месячная выгода
    
    def _calculate_investments_benefit(self, transactions: pd.DataFrame) -> float:
        """Расчет релевантности инвестиций"""
        if transactions.empty:
            return 0.0
            
        # Проверка на инвестиционные категории
        invest_categories = [cat for cat in transactions['category'].unique() 
                           if 'invest' in cat.lower()]
        
        return 1.0 if invest_categories else 0.0
    
    def _calculate_gold_benefit(self, transactions: pd.DataFrame) -> float:
        """Расчет релевантности золота"""
        if transactions.empty:
            return 0.0
            
        # Проверка на золотые категории
        gold_categories = [cat for cat in transactions['category'].unique() 
                         if 'gold' in cat.lower() or 'золот' in cat.lower()]
        
        return 1.0 if gold_categories else 0.0
    
    def generate_push_notification(self, client_analysis: Dict) -> str:
        """Генерация персонального push-уведомления"""
        client_code = client_analysis['client_code']
        best_product = client_analysis['best_product']
        client_profile = client_analysis['client_profile']
        transactions = client_analysis['transactions']
        transfers = client_analysis['transfers']
        benefits = client_analysis['benefits']
        
        # Получение данных о клиенте
        name = client_profile.get('name', 'Клиент')
        city = client_profile.get('city', '')
        avg_balance = client_profile.get('avg_monthly_balance_KZT', 0)
        
        # Расчет статистики трат
        total_spend = transactions['amount_kzt'].sum() if not transactions.empty else 0
        top_category = transactions.groupby('category')['amount_kzt'].sum().idxmax() if not transactions.empty else ''
        
        # Генерация уведомления в зависимости от продукта
        if best_product == 'travel_card':
            travel_spend = transactions[
                transactions['category'].isin(PRODUCTS_CONFIG['travel_card']['categories'])
            ]['amount_kzt'].sum() if not transactions.empty else 0
            
            monthly_benefit = benefits.get('travel_card', 0)
            
            if travel_spend > 50000:
                return f"Вы потратили {self._format_amount(travel_spend)} на поездки и такси. Карта для путешествий вернет вам {self._format_amount(monthly_benefit)} кешбэка! Открыть"
            else:
                return f"Планируете поездку? Карта для путешествий даст 4% кешбэка на такси и авиабилеты. Экономьте с каждой поездкой! Посмотреть"
        
        elif best_product == 'premium_card':
            monthly_benefit = benefits.get('premium_card', 0)
            cashback_rate = 2
            if avg_balance >= 6000000:
                cashback_rate = 4
            elif avg_balance >= 1000000:
                cashback_rate = 3
                
            return f"Премиальная карта с кешбэком {cashback_rate}% принесет вам {self._format_amount(monthly_benefit)} в месяц. Без комиссий за переводы! Открыть"
        
        elif best_product == 'credit_card':
            monthly_benefit = benefits.get('credit_card', 0)
            if top_category:
                return f"Кредитная карта вернет 10% с покупок в категории \"{top_category}\". Ваша выгода: {self._format_amount(monthly_benefit)} в месяц! Открыть"
            else:
                return f"Кредитная карта с 10% кешбэком на топ-категории и онлайн-сервисы. Получайте больше от каждой покупки! Посмотреть"
        
        elif best_product == 'fx_exchange':
            fx_turnover = transfers[transfers['currency'] != 'KZT']['amount_kzt'].sum() if not transfers.empty else 0
            monthly_benefit = benefits.get('fx_exchange', 0)
            
            if fx_turnover > 100000:
                return f"Вы обменяли {self._format_amount(fx_turnover)} валюты. FX-обмен сэкономит {self._format_amount(monthly_benefit)} на спрэде! Настроить"
            else:
                return f"Обменивайте валюту выгоднее! FX-сервис со спрэдом всего 0,5%. Экономьте на каждом обмене! Посмотреть"
        
        elif best_product == 'cash_loan':
            return f"Нужны средства на ремонт или крупную покупку? Кредит наличными до 10 млн ₸ с выгодной ставкой. Рассчитать"
        
        elif best_product == 'deposits':
            free_cash = max(avg_balance - 0.3 * total_spend, 0)
            monthly_benefit = benefits.get('deposits', 0)
            
            if free_cash > 500000:
                return f"У вас {self._format_amount(free_cash)} свободных средств. Депозит 16,5% принесет {self._format_amount(monthly_benefit)} в месяц! Открыть"
            else:
                return f"Сберегательный депозит 16,5% годовых. Ваши деньги работают на вас круглосуточно! Посмотреть"
        
        elif best_product == 'investments':
            return f"Готовы инвестировать? Комиссия 0%, доступ к мировым рынкам. Начните с {self._format_amount(10000)}! Открыть"
        
        elif best_product == 'gold':
            return f"Золото — защита от инфляции. Покупайте и продавайте драгметаллы онлайн без комиссий! Посмотреть"
        
        else:
            # Fallback на депозиты
            return f"Депозит 16,5% — надежный доход для ваших сбережений. Откройте онлайн за 2 минуты! Открыть"
    
    def _format_amount(self, amount: float) -> str:
        """Форматирование суммы согласно требованиям"""
        if amount == 0:
            return "0 ₸"
        
        # Округление до целых
        amount = int(round(amount))
        
        # Форматирование с пробелами по тысячам
        formatted = f"{amount:,}".replace(',', ' ')
        
        return f"{formatted} ₸"
    
    def save_results(self, results: List[Dict], output_path: str):
        """Сохранение результатов в файлы"""
        # Подготовка данных для основного результата
        result_data = []
        diagnostics_data = []
        report_data = {}
        
        for client_analysis in results:
            client_code = client_analysis['client_code']
            best_product = client_analysis['best_product']
            
            # Генерация push-уведомления
            push_notification = self.generate_push_notification(client_analysis)
            
            # Основной результат
            result_data.append({
                'client_code': client_code,
                'product': PRODUCTS_CONFIG.get(best_product, {}).get('name', best_product),
                'push_notification': push_notification
            })
            
            # Диагностические данные (Top-4)
            for i, (product, benefit) in enumerate(client_analysis['top4'], 1):
                diagnostics_data.append({
                    'client_code': client_code,
                    'rank': i,
                    'product': PRODUCTS_CONFIG.get(product, {}).get('name', product),
                    'benefit_kzt': round(benefit, 2)
                })
            
            # Данные для отчета
            report_data[str(client_code)] = {
                'best_product': best_product,
                'benefits': {k: round(v, 2) for k, v in client_analysis['benefits'].items()},
                'reasoning': f"Выбран продукт {best_product} с выгодой {round(client_analysis['benefits'][best_product], 2)} ₸/мес"
            }
        
        # Сохранение основного результата
        result_df = pd.DataFrame(result_data)
        result_df.to_csv(output_path, index=False, encoding='utf-8-sig')
        logger.info(f"Основные результаты сохранены в {output_path}")
        
        # Сохранение диагностических данных
        diagnostics_path = output_path.replace('.csv', '_diagnostics_top4.csv')
        diagnostics_df = pd.DataFrame(diagnostics_data)
        diagnostics_df.to_csv(diagnostics_path, index=False, encoding='utf-8-sig')
        logger.info(f"Диагностические данные сохранены в {diagnostics_path}")
        
        # Сохранение отчета
        report_path = output_path.replace('.csv', '_report.json')
        with open(report_path, 'w', encoding='utf-8') as f:
            json.dump(report_data, f, ensure_ascii=False, indent=2)
        logger.info(f"Отчет сохранен в {report_path}")

def main():
    """Основная функция"""
    parser = argparse.ArgumentParser(
        description='Утилита для анализа финансовых данных и рекомендации продуктов'
    )
    parser.add_argument(
        '--data', 
        default=r'C:\Users\Palea\Desktop\sapiens\dataset',
        help='Путь к папке с данными'
    )
    parser.add_argument(
        '--profiles', 
        default='*profile*.csv',
        help='Маска для файлов профилей'
    )
    parser.add_argument(
        '--transactions', 
        default='*transact*.csv',
        help='Маска для файлов транзакций'
    )
    parser.add_argument(
        '--transfers', 
        default='*transfer*.csv',
        help='Маска для файлов переводов'
    )
    parser.add_argument(
        '--out', 
        default='result.csv',
        help='Путь к выходному файлу'
    )
    
    args = parser.parse_args()
    
    # Проверка существования папки с данными
    if not os.path.exists(args.data):
        logger.error(f"Папка с данными не найдена: {args.data}")
        sys.exit(1)
    
    # Инициализация анализатора
    analyzer = FinancialAnalyzer(args.data)
    
    # Загрузка данных
    if not analyzer.load_data(args.profiles, args.transactions, args.transfers):
        logger.error("Не удалось загрузить данные")
        sys.exit(1)
    
    # Нормализация данных
    if not analyzer.normalize_data():
        logger.error("Не удалось нормализовать данные")
        sys.exit(1)
    
    # Анализ клиентов
    logger.info("Начинаем анализ клиентов...")
    results = analyzer.analyze_clients()
    
    # Сохранение результатов
    analyzer.save_results(results, args.out)
    
    logger.info(f"Анализ завершен для {len(results)} клиентов")
    logger.info(f"Результаты сохранены в {args.out}")

if __name__ == '__main__':
    main()