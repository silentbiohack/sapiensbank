#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Веб-API для финансового анализатора
"""

import json
import os
import sys
import tempfile
from pathlib import Path
from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from werkzeug.utils import secure_filename

# Добавляем путь к backend модулю
backend_path = str(Path(__file__).parent.parent.parent.parent / 'backend')
sys.path.insert(0, backend_path)

try:
    from app import FinancialAnalyzer
except ImportError:
    print(f"Не удалось импортировать FinancialAnalyzer из {backend_path}")
    print(f"Содержимое папки backend: {list(Path(backend_path).glob('*')) if Path(backend_path).exists() else 'Папка не существует'}")
    raise

app = Flask(__name__)
CORS(app)  # Разрешаем CORS для всех доменов

# Конфигурация
UPLOAD_FOLDER = tempfile.mkdtemp()
ALLOWED_EXTENSIONS = {'csv', 'parquet'}
MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max file size

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_CONTENT_LENGTH

def allowed_file(filename):
    """Проверка разрешенных расширений файлов"""
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/api/health', methods=['GET'])
def health_check():
    """Проверка работоспособности API"""
    return jsonify({'status': 'ok', 'message': 'Financial Analyzer API is running'})

@app.route('/api/analyze', methods=['POST'])
def analyze_data():
    """Анализ загруженных данных"""
    try:
        # Проверяем наличие файлов
        if 'profiles' not in request.files or 'transactions' not in request.files or 'transfers' not in request.files:
            return jsonify({
                'error': 'Необходимо загрузить все три типа файлов: profiles, transactions, transfers'
            }), 400
        
        profiles_file = request.files['profiles']
        transactions_files = request.files.getlist('transactions')
        transfers_files = request.files.getlist('transfers')
        
        # Проверяем, что файлы выбраны
        if profiles_file.filename == '' or not transactions_files or not transfers_files:
            return jsonify({'error': 'Не все файлы выбраны'}), 400
        
        # Создаем временную папку для данных
        temp_data_dir = tempfile.mkdtemp()
        
        # Сохраняем файлы профилей
        if profiles_file and allowed_file(profiles_file.filename):
            filename = secure_filename(profiles_file.filename)
            profiles_path = os.path.join(temp_data_dir, f"clients.csv")
            profiles_file.save(profiles_path)
        
        # Сохраняем файлы транзакций
        for i, trans_file in enumerate(transactions_files):
            if trans_file and allowed_file(trans_file.filename):
                filename = secure_filename(trans_file.filename)
                trans_path = os.path.join(temp_data_dir, f"client_{i+1}_transactions_3m.csv")
                trans_file.save(trans_path)
        
        # Сохраняем файлы переводов
        for i, transfer_file in enumerate(transfers_files):
            if transfer_file and allowed_file(transfer_file.filename):
                filename = secure_filename(transfer_file.filename)
                transfer_path = os.path.join(temp_data_dir, f"client_{i+1}_transfers_3m.csv")
                transfer_file.save(transfer_path)
        
        # Инициализируем анализатор
        analyzer = FinancialAnalyzer(temp_data_dir)
        
        # Загружаем данные
        if not analyzer.load_data():
            return jsonify({'error': 'Не удалось загрузить данные'}), 500
        
        # Нормализуем данные
        if not analyzer.normalize_data():
            return jsonify({'error': 'Не удалось нормализовать данные'}), 500
        
        # Анализируем клиентов
        results = analyzer.analyze_clients()
        
        # Сохраняем результаты во временные файлы
        result_file = os.path.join(temp_data_dir, 'result.csv')
        analyzer.save_results(results, result_file)
        
        # Читаем результаты для отправки
        with open(result_file, 'r', encoding='utf-8') as f:
            result_content = f.read()
        
        # Читаем диагностические данные если они есть
        diagnostics_file = os.path.join(temp_data_dir, 'result_diagnostics_top4.csv')
        diagnostics_content = ''
        if os.path.exists(diagnostics_file):
            with open(diagnostics_file, 'r', encoding='utf-8') as f:
                diagnostics_content = f.read()
        
        # Читаем отчет если он есть
        report_file = os.path.join(temp_data_dir, 'result_report.json')
        report_content = {}
        if os.path.exists(report_file):
            with open(report_file, 'r', encoding='utf-8') as f:
                report_content = json.load(f)
        
        # Очищаем временные файлы
        import shutil
        shutil.rmtree(temp_data_dir)
        
        return jsonify({
            'success': True,
            'message': f'Анализ завершен для {len(results)} клиентов',
            'results': result_content,
            'diagnostics': diagnostics_content,
            'report': report_content,
            'clients_count': len(results)
        })
        
    except Exception as e:
        return jsonify({'error': f'Ошибка при анализе: {str(e)}'}), 500

@app.route('/api/analyze-existing', methods=['POST'])
def analyze_existing_data():
    """Анализ существующих данных из папки dataset"""
    try:
        data_path = request.json.get('data_path', r'C:\Users\Palea\Desktop\sapiens\dataset')
        
        if not os.path.exists(data_path):
            return jsonify({'error': f'Папка с данными не найдена: {data_path}'}), 400
        
        # Инициализируем анализатор
        analyzer = FinancialAnalyzer(data_path)
        
        # Загружаем данные
        if not analyzer.load_data():
            return jsonify({'error': 'Не удалось загрузить данные'}), 500
        
        # Нормализуем данные
        if not analyzer.normalize_data():
            return jsonify({'error': 'Не удалось нормализовать данные'}), 500
        
        # Анализируем клиентов
        results = analyzer.analyze_clients()
        
        # Сохраняем результаты
        result_file = os.path.join(data_path, '..', 'result.csv')
        analyzer.save_results(results, result_file)
        
        # Читаем результаты
        with open(result_file, 'r', encoding='utf-8') as f:
            result_content = f.read()
        
        return jsonify({
            'success': True,
            'message': f'Анализ завершен для {len(results)} клиентов',
            'results': result_content,
            'clients_count': len(results)
        })
        
    except Exception as e:
        return jsonify({'error': f'Ошибка при анализе: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)