#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
FastAPI backend для финансовой утилиты
"""

import asyncio
import json
import logging
import os
import uuid
from datetime import datetime
from pathlib import Path
from typing import Dict, List, Optional, Any

from fastapi import FastAPI, HTTPException, UploadFile, File, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse, JSONResponse
from pydantic import BaseModel
import pandas as pd

from modules.data_handler import DataHandler
from modules.analyzer import FinancialAnalyzer

# Настройка логирования
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Инициализация FastAPI
app = FastAPI(
    title="Financial Analysis API",
    description="API для анализа финансовых данных клиентов",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Глобальные переменные для хранения состояния
analysis_tasks: Dict[str, Dict] = {}
data_storage: Dict[str, Any] = {}

# Pydantic модели
class DataValidationResponse(BaseModel):
    valid: bool
    message: str
    files_info: Optional[Dict[str, Any]] = None
    errors: Optional[List[str]] = None

class AnalysisStatus(BaseModel):
    task_id: str
    status: str  # pending, running, completed, error
    progress: float
    message: str
    started_at: Optional[datetime] = None
    completed_at: Optional[datetime] = None
    error: Optional[str] = None

class AnalysisResult(BaseModel):
    task_id: str
    status: str
    results: Optional[List[Dict]] = None
    summary: Optional[Dict] = None
    files: Optional[Dict[str, str]] = None

@app.get("/")
async def root():
    """Корневой эндпоинт"""
    return {"message": "Financial Analysis API", "version": "1.0.0"}

@app.post("/api/data/validate")
async def validate_data(files: List[UploadFile] = File(...)) -> DataValidationResponse:
    """Валидация загруженных файлов данных"""
    try:
        files_info = {}
        errors = []
        
        # Проверяем каждый файл
        for file in files:
            if not file.filename.endswith('.csv'):
                errors.append(f"Файл {file.filename} не является CSV")
                continue
                
            # Читаем содержимое файла
            content = await file.read()
            await file.seek(0)  # Возвращаем указатель в начало
            
            try:
                # Пробуем прочитать как CSV
                df = pd.read_csv(pd.io.common.StringIO(content.decode('utf-8')))
                files_info[file.filename] = {
                    "rows": len(df),
                    "columns": list(df.columns),
                    "size_bytes": len(content)
                }
            except Exception as e:
                errors.append(f"Ошибка чтения файла {file.filename}: {str(e)}")
        
        # Проверяем наличие обязательных файлов
        required_patterns = ['client', 'transact', 'transfer']
        for pattern in required_patterns:
            if not any(pattern in filename.lower() for filename in files_info.keys()):
                errors.append(f"Не найден файл с паттерном '{pattern}'")
        
        is_valid = len(errors) == 0
        
        return DataValidationResponse(
            valid=is_valid,
            message="Данные валидны" if is_valid else "Обнаружены ошибки в данных",
            files_info=files_info if is_valid else None,
            errors=errors if errors else None
        )
        
    except Exception as e:
        logger.error(f"Ошибка валидации данных: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/data/upload")
async def upload_data(files: List[UploadFile] = File(...)) -> Dict[str, str]:
    """Загрузка файлов данных"""
    try:
        # Создаем временную папку для данных
        data_dir = Path("temp_data")
        data_dir.mkdir(exist_ok=True)
        
        uploaded_files = []
        
        for file in files:
            if not file.filename.endswith('.csv'):
                continue
                
            # Сохраняем файл
            file_path = data_dir / file.filename
            content = await file.read()
            
            with open(file_path, 'wb') as f:
                f.write(content)
            
            uploaded_files.append(file.filename)
        
        # Сохраняем информацию о загруженных данных
        data_storage["current_data_path"] = str(data_dir)
        data_storage["uploaded_files"] = uploaded_files
        data_storage["upload_time"] = datetime.now().isoformat()
        
        return {
            "message": f"Загружено {len(uploaded_files)} файлов",
            "files": uploaded_files,
            "data_path": str(data_dir)
        }
        
    except Exception as e:
        logger.error(f"Ошибка загрузки данных: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/analysis/start")
async def start_analysis(background_tasks: BackgroundTasks) -> Dict[str, str]:
    """Запуск анализа данных"""
    try:
        # Проверяем наличие данных
        if "current_data_path" not in data_storage:
            raise HTTPException(status_code=400, detail="Данные не загружены")
        
        # Создаем новую задачу анализа
        task_id = str(uuid.uuid4())
        
        analysis_tasks[task_id] = {
            "status": "pending",
            "progress": 0.0,
            "message": "Анализ поставлен в очередь",
            "started_at": datetime.now(),
            "completed_at": None,
            "error": None,
            "results": None
        }
        
        # Запускаем анализ в фоне
        background_tasks.add_task(run_analysis, task_id)
        
        return {"task_id": task_id, "message": "Анализ запущен"}
        
    except Exception as e:
        logger.error(f"Ошибка запуска анализа: {e}")
        raise HTTPException(status_code=500, detail=str(e))

async def run_analysis(task_id: str):
    """Выполнение анализа в фоновом режиме"""
    try:
        # Обновляем статус
        analysis_tasks[task_id]["status"] = "running"
        analysis_tasks[task_id]["message"] = "Инициализация обработчиков"
        analysis_tasks[task_id]["progress"] = 10.0
        
        # Инициализируем обработчики
        data_path = data_storage["current_data_path"]
        data_handler = DataHandler()
        analyzer = FinancialAnalyzer()
        
        # Загрузка данных
        analysis_tasks[task_id]["message"] = "Загрузка данных"
        analysis_tasks[task_id]["progress"] = 30.0
        
        # Определяем файлы данных
        uploaded_files = data_storage.get("uploaded_files", [])
        profiles_file = next((f for f in uploaded_files if "client" in f.lower()), None)
        transactions_file = next((f for f in uploaded_files if "transact" in f.lower()), None)
        transfers_file = next((f for f in uploaded_files if "transfer" in f.lower()), None)
        
        if not all([profiles_file, transactions_file, transfers_file]):
            raise Exception("Не найдены необходимые файлы данных")
        
        profiles = data_handler.load_data(os.path.join(data_path, profiles_file))
        transactions = data_handler.load_data(os.path.join(data_path, transactions_file))
        transfers = data_handler.load_data(os.path.join(data_path, transfers_file))
        
        # Нормализация данных
        analysis_tasks[task_id]["message"] = "Нормализация данных"
        analysis_tasks[task_id]["progress"] = 50.0
        
        profiles_norm = data_handler.normalize_data(profiles, 'profiles')
        transactions_norm = data_handler.normalize_data(transactions, 'transactions')
        transfers_norm = data_handler.normalize_data(transfers, 'transfers')
        
        # Анализ клиентов
        analysis_tasks[task_id]["message"] = "Анализ клиентов"
        analysis_tasks[task_id]["progress"] = 70.0
        
        results = []
        unique_clients = profiles_norm['client_code'].unique()
        
        for i, client_code in enumerate(unique_clients):
            client_profile = profiles_norm[profiles_norm['client_code'] == client_code].iloc[0]
            client_transactions = transactions_norm[transactions_norm['client_code'] == client_code]
            client_transfers = transfers_norm[transfers_norm['client_code'] == client_code]
            
            client_result = analyzer.analyze_client(
                client_code, client_profile, client_transactions, client_transfers
            )
            results.append(client_result)
            
            # Обновление прогресса
            progress = 70 + int((i + 1) / len(unique_clients) * 20)
            analysis_tasks[task_id]["progress"] = progress
        
        # Сохранение результатов
        analysis_tasks[task_id]["message"] = "Сохранение результатов"
        analysis_tasks[task_id]["progress"] = 90.0
        
        output_file = f"result_{task_id}.csv"
        results_df = pd.DataFrame(results)
        results_df.to_csv(output_file, index=False)
        
        # Завершение
        analysis_tasks[task_id]["status"] = "completed"
        analysis_tasks[task_id]["message"] = "Анализ завершен"
        analysis_tasks[task_id]["progress"] = 100.0
        analysis_tasks[task_id]["completed_at"] = datetime.now()
        analysis_tasks[task_id]["results"] = results
        
        logger.info(f"Анализ {task_id} завершен успешно")
        
    except Exception as e:
        analysis_tasks[task_id]["status"] = "error"
        analysis_tasks[task_id]["error"] = str(e)
        analysis_tasks[task_id]["message"] = f"Ошибка: {str(e)}"
        logger.error(f"Ошибка анализа {task_id}: {e}")

@app.get("/api/analysis/status/{task_id}")
async def get_analysis_status(task_id: str) -> AnalysisStatus:
    """Получение статуса анализа"""
    if task_id not in analysis_tasks:
        raise HTTPException(status_code=404, detail="Задача не найдена")
    
    task = analysis_tasks[task_id]
    return AnalysisStatus(
        task_id=task_id,
        status=task["status"],
        progress=task["progress"],
        message=task["message"],
        started_at=task["started_at"],
        completed_at=task["completed_at"],
        error=task["error"]
    )

@app.get("/api/analysis/results/{task_id}")
async def get_analysis_results(task_id: str) -> AnalysisResult:
    """Получение результатов анализа"""
    if task_id not in analysis_tasks:
        raise HTTPException(status_code=404, detail="Задача не найдена")
    
    task = analysis_tasks[task_id]
    
    if task["status"] != "completed":
        raise HTTPException(status_code=400, detail="Анализ еще не завершен")
    
    # Подготавливаем сводку
    results = task["results"]
    summary = {
        "total_clients": len(results) if results else 0,
        "analysis_date": task["completed_at"].isoformat() if task["completed_at"] else None
    }
    
    return AnalysisResult(
        task_id=task_id,
        status=task["status"],
        results=results,
        summary=summary,
        files={"csv": f"result_{task_id}.csv"}
    )

@app.get("/api/analysis/stream/{task_id}")
async def stream_analysis_progress(task_id: str):
    """Server-Sent Events для отслеживания прогресса анализа"""
    if task_id not in analysis_tasks:
        raise HTTPException(status_code=404, detail="Задача не найдена")
    
    async def event_stream():
        while True:
            if task_id not in analysis_tasks:
                break
                
            task = analysis_tasks[task_id]
            
            # Отправляем текущий статус
            data = {
                "status": task["status"],
                "progress": task["progress"],
                "message": task["message"],
                "error": task["error"]
            }
            
            yield f"data: {json.dumps(data)}\n\n"
            
            # Если задача завершена, прекращаем стрим
            if task["status"] in ["completed", "error"]:
                break
                
            await asyncio.sleep(1)  # Обновляем каждую секунду
    
    return StreamingResponse(
        event_stream(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
        }
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)