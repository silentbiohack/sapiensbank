#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Модуль для работы с данными - загрузка, валидация, нормализация
"""

import logging
import pandas as pd
from pathlib import Path
from typing import Dict, List, Optional, Tuple
from datetime import datetime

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

class DataHandler:
    """Класс для работы с данными клиентов"""
    
    def __init__(self, data_path: str):
        self.data_path = Path(data_path)
        self.profiles_df = None
        self.transactions_df = None
        self.transfers_df = None
        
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
                
            logger.info("Данные успешно нормализованы")
            return True
            
        except Exception as e:
            logger.error(f"Ошибка при нормализации данных: {e}")
            return False
    
    def _normalize_dates_and_currency(self, df: pd.DataFrame) -> pd.DataFrame:
        """Нормализация дат и конвертация валют"""
        df = df.copy()
        
        # Нормализация дат
        if 'date' in df.columns:
            df['date'] = pd.to_datetime(df['date'], errors='coerce')
        elif 'transaction_date' in df.columns:
            df['date'] = pd.to_datetime(df['transaction_date'], errors='coerce')
        elif 'transfer_date' in df.columns:
            df['date'] = pd.to_datetime(df['transfer_date'], errors='coerce')
            
        # Конвертация валют в KZT
        if 'amount' in df.columns and 'currency' in df.columns:
            df['amount_kzt'] = df.apply(
                lambda row: self._convert_to_kzt(row['amount'], row.get('currency', 'KZT')), 
                axis=1
            )
        elif 'sum' in df.columns and 'currency' in df.columns:
            df['amount_kzt'] = df.apply(
                lambda row: self._convert_to_kzt(row['sum'], row.get('currency', 'KZT')), 
                axis=1
            )
        
        return df
    
    def _convert_to_kzt(self, amount: float, currency: str) -> float:
        """Конвертация суммы в тенге"""
        if pd.isna(amount) or pd.isna(currency):
            return 0.0
            
        currency = str(currency).upper()
        rate = FX_RATES.get(currency, 1.0)
        return float(amount) * rate
    
    def validate_data_structure(self) -> Dict[str, List[str]]:
        """Валидация структуры данных"""
        errors = []
        warnings = []
        
        # Проверка профилей
        if self.profiles_df is None:
            errors.append("Профили клиентов не загружены")
        else:
            required_profile_cols = ['client_id']
            missing_cols = [col for col in required_profile_cols if col not in self.profiles_df.columns]
            if missing_cols:
                errors.append(f"В профилях отсутствуют колонки: {missing_cols}")
        
        # Проверка транзакций
        if self.transactions_df is None:
            errors.append("Транзакции не загружены")
        else:
            required_transaction_cols = ['client_id']
            missing_cols = [col for col in required_transaction_cols if col not in self.transactions_df.columns]
            if missing_cols:
                errors.append(f"В транзакциях отсутствуют колонки: {missing_cols}")
        
        # Проверка переводов
        if self.transfers_df is None:
            errors.append("Переводы не загружены")
        else:
            required_transfer_cols = ['client_id']
            missing_cols = [col for col in required_transfer_cols if col not in self.transfers_df.columns]
            if missing_cols:
                errors.append(f"В переводах отсутствуют колонки: {missing_cols}")
        
        return {"errors": errors, "warnings": warnings}
    
    def get_data_summary(self) -> Dict[str, any]:
        """Получение сводки по данным"""
        summary = {}
        
        if self.profiles_df is not None:
            summary['profiles'] = {
                'count': len(self.profiles_df),
                'columns': list(self.profiles_df.columns)
            }
        
        if self.transactions_df is not None:
            summary['transactions'] = {
                'count': len(self.transactions_df),
                'columns': list(self.transactions_df.columns),
                'date_range': self._get_date_range(self.transactions_df)
            }
        
        if self.transfers_df is not None:
            summary['transfers'] = {
                'count': len(self.transfers_df),
                'columns': list(self.transfers_df.columns),
                'date_range': self._get_date_range(self.transfers_df)
            }
        
        return summary
    
    def _get_date_range(self, df: pd.DataFrame) -> Dict[str, str]:
        """Получение диапазона дат"""
        date_col = None
        for col in ['date', 'transaction_date', 'transfer_date']:
            if col in df.columns:
                date_col = col
                break
        
        if date_col is None:
            return {"min": None, "max": None}
        
        dates = pd.to_datetime(df[date_col], errors='coerce').dropna()
        if len(dates) == 0:
            return {"min": None, "max": None}
        
        return {
            "min": dates.min().isoformat(),
            "max": dates.max().isoformat()
        }