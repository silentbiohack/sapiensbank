from typing import Dict, List, Any
import pandas as pd
from datetime import datetime, timedelta

# Конфигурация продуктов
PRODUCTS_CONFIG = {
    'travel_card': {
        'categories': ['Такси', 'Авиабилеты', 'Отели', 'Аренда авто'],
        'cashback_rate': 0.04,
        'min_spend_threshold': 30000
    },
    'premium_card': {
        'balance_tiers': {
            6000000: {'cashback_rate': 0.04, 'monthly_fee': 0},
            1000000: {'cashback_rate': 0.03, 'monthly_fee': 2990},
            0: {'cashback_rate': 0.02, 'monthly_fee': 4990}
        }
    },
    'credit_card': {
        'top_category_cashback': 0.10,
        'online_cashback': 0.05,
        'min_spend_threshold': 50000
    },
    'fx_exchange': {
        'spread_savings': 0.005,
        'min_turnover_threshold': 100000
    },
    'cash_loan': {
        'deficit_threshold': 0.2,
        'relevant_categories': ['Ремонт', 'Мебель', 'Техника', 'Образование']
    },
    'deposits': {
        'savings': {'rate': 0.165, 'min_amount': 10000},
        'term': {'rate': 0.18, 'min_amount': 100000}
    },
    'investments': {
        'commission': 0.0,
        'min_amount': 10000
    },
    'gold': {
        'commission': 0.0,
        'min_amount': 50000
    }
}

class FinancialAnalyzer:
    """Класс для анализа финансовых данных клиентов"""
    
    def __init__(self):
        self.products_config = PRODUCTS_CONFIG
    
    def analyze_client(self, client_code: str, profile: pd.Series, 
                      transactions: pd.DataFrame, transfers: pd.DataFrame) -> Dict[str, Any]:
        """Анализ клиента и рекомендация продуктов"""
        
        # Фильтрация данных за последние 3 месяца
        end_date = datetime.now()
        start_date = end_date - timedelta(days=90)
        
        recent_transactions = self._filter_by_date(transactions, start_date, end_date)
        recent_transfers = self._filter_by_date(transfers, start_date, end_date)
        
        # Расчет выгод по каждому продукту
        benefits = {
            'travel_card': self._calculate_travel_card_benefit(recent_transactions),
            'premium_card': self._calculate_premium_card_benefit(recent_transactions, profile),
            'credit_card': self._calculate_credit_card_benefit(recent_transactions),
            'fx_exchange': self._calculate_fx_exchange_benefit(recent_transfers),
            'cash_loan': self._calculate_cash_loan_benefit(recent_transactions, recent_transfers),
            'deposits': self._calculate_deposits_benefit(recent_transactions, profile),
            'investments': self._calculate_investments_benefit(recent_transactions),
            'gold': self._calculate_gold_benefit(recent_transactions)
        }
        
        # Определение лучшего продукта
        best_product = max(benefits.items(), key=lambda x: x[1])[0]
        
        # Генерация push-уведомления
        analysis_result = {
            'client_code': client_code,
            'client_profile': profile,
            'transactions': recent_transactions,
            'transfers': recent_transfers,
            'benefits': benefits,
            'best_product': best_product
        }
        
        push_notification = self.generate_push_notification(analysis_result)
        
        return {
            'client_code': client_code,
            'best_product': best_product,
            'benefits': benefits,
            'push_notification': push_notification,
            'analysis_data': analysis_result
        }
    
    def _filter_by_date(self, df: pd.DataFrame, start_date: datetime, end_date: datetime) -> pd.DataFrame:
        """Фильтрация DataFrame по дате"""
        if df.empty or 'date' not in df.columns:
            return df
        
        df_copy = df.copy()
        df_copy['date'] = pd.to_datetime(df_copy['date'])
        return df_copy[(df_copy['date'] >= start_date) & (df_copy['date'] <= end_date)]
    
    def _calculate_travel_card_benefit(self, transactions: pd.DataFrame) -> float:
        """Расчет выгоды по карте для путешествий"""
        if transactions.empty:
            return 0.0
        
        travel_categories = self.products_config['travel_card']['categories']
        cashback_rate = self.products_config['travel_card']['cashback_rate']
        
        travel_spend = transactions[
            transactions['category'].isin(travel_categories)
        ]['amount_kzt'].sum()
        
        return travel_spend * cashback_rate
    
    def _calculate_premium_card_benefit(self, transactions: pd.DataFrame, profile: pd.Series) -> float:
        """Расчет выгоды по премиальной карте"""
        if transactions.empty:
            return 0.0
        
        avg_balance = profile.get('avg_monthly_balance_KZT', 0)
        total_spend = transactions['amount_kzt'].sum()
        
        # Определение тарифа по балансу
        balance_tiers = self.products_config['premium_card']['balance_tiers']
        
        for min_balance in sorted(balance_tiers.keys(), reverse=True):
            if avg_balance >= min_balance:
                tier = balance_tiers[min_balance]
                cashback = total_spend * tier['cashback_rate']
                monthly_fee = tier['monthly_fee']
                return max(cashback - monthly_fee, 0)
        
        return 0.0
    
    def _calculate_credit_card_benefit(self, transactions: pd.DataFrame) -> float:
        """Расчет выгоды по кредитной карте"""
        if transactions.empty:
            return 0.0
        
        # Топ категория по тратам
        category_spend = transactions.groupby('category')['amount_kzt'].sum()
        if category_spend.empty:
            return 0.0
        
        top_category_spend = category_spend.max()
        top_category_cashback = top_category_spend * self.products_config['credit_card']['top_category_cashback']
        
        # Онлайн покупки (упрощенная логика)
        online_spend = transactions[
            transactions['category'].str.contains('Онлайн|Интернет', case=False, na=False)
        ]['amount_kzt'].sum()
        online_cashback = online_spend * self.products_config['credit_card']['online_cashback']
        
        return top_category_cashback + online_cashback
    
    def _calculate_fx_exchange_benefit(self, transfers: pd.DataFrame) -> float:
        """Расчет выгоды по валютному обмену"""
        if transfers.empty:
            return 0.0
        
        # Валютные операции (не KZT)
        fx_transfers = transfers[transfers['currency'] != 'KZT']
        if fx_transfers.empty:
            return 0.0
        
        fx_turnover = fx_transfers['amount_kzt'].sum()
        spread_savings = fx_turnover * self.products_config['fx_exchange']['spread_savings']
        
        return spread_savings
    
    def _calculate_cash_loan_benefit(self, transactions: pd.DataFrame, transfers: pd.DataFrame) -> float:
        """Расчет релевантности кредита наличными"""
        # Проверка дефицита кэша
        total_expenses = transactions['amount_kzt'].sum() if not transactions.empty else 0
        total_income = transfers[transfers['direction'] == 'in']['amount_kzt'].sum() if not transfers.empty else 0
        
        deficit_threshold = self.products_config['cash_loan']['deficit_threshold']
        deficit_condition = (total_expenses > total_income * (1 + deficit_threshold))
        
        # Проверка релевантных категорий
        relevant_categories = self.products_config['cash_loan']['relevant_categories']
        has_relevant_spending = False
        
        if not transactions.empty:
            has_relevant_spending = any(
                cat in transactions['category'].values 
                for cat in relevant_categories
            )
        
        if not transfers.empty:
            has_relevant_spending = has_relevant_spending or any(
                cat in transfers['type'].values 
                for cat in relevant_categories
            )
        
        return 1.0 if (deficit_condition or has_relevant_spending) else 0.0
    
    def _calculate_deposits_benefit(self, transactions: pd.DataFrame, profile: pd.Series) -> float:
        """Расчет выгоды по депозитам"""
        avg_balance = profile.get('avg_monthly_balance_KZT', 0)
        total_spend = transactions['amount_kzt'].sum() if not transactions.empty else 0
        
        free_cash = max(avg_balance - 0.3 * total_spend, 0)
        
        # Выбор типа депозита
        if free_cash >= self.products_config['deposits']['term']['min_amount']:
            deposit_rate = self.products_config['deposits']['term']['rate']
        else:
            deposit_rate = self.products_config['deposits']['savings']['rate']
        
        return free_cash * deposit_rate / 12  # Месячная выгода
    
    def _calculate_investments_benefit(self, transactions: pd.DataFrame) -> float:
        """Расчет релевантности инвестиций"""
        if transactions.empty:
            return 0.0
        
        # Проверка на инвестиционные категории
        invest_categories = [
            cat for cat in transactions['category'].unique() 
            if 'invest' in cat.lower() or 'инвест' in cat.lower()
        ]
        
        return 1.0 if invest_categories else 0.0
    
    def _calculate_gold_benefit(self, transactions: pd.DataFrame) -> float:
        """Расчет релевантности золота"""
        if transactions.empty:
            return 0.0
        
        # Проверка на золотые категории
        gold_categories = [
            cat for cat in transactions['category'].unique() 
            if 'gold' in cat.lower() or 'золот' in cat.lower()
        ]
        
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
        top_category = ''
        if not transactions.empty:
            category_spend = transactions.groupby('category')['amount_kzt'].sum()
            if not category_spend.empty:
                top_category = category_spend.idxmax()
        
        # Генерация уведомления в зависимости от продукта
        if best_product == 'travel_card':
            travel_categories = self.products_config['travel_card']['categories']
            travel_spend = 0
            if not transactions.empty:
                travel_spend = transactions[
                    transactions['category'].isin(travel_categories)
                ]['amount_kzt'].sum()
            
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
            fx_turnover = 0
            if not transfers.empty:
                fx_turnover = transfers[transfers['currency'] != 'KZT']['amount_kzt'].sum()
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