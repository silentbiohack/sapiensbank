import { NextRequest, NextResponse } from 'next/server'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8000'

export async function POST(request: NextRequest) {
  try {
    // Получаем параметры запроса
    const body = await request.json().catch(() => ({}))
    
    // Отправляем запрос на backend для запуска анализа
    const response = await fetch(`${BACKEND_URL}/start`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body)
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Backend error:', errorText)
      
      return NextResponse.json(
        { 
          error: 'Ошибка запуска анализа на backend сервере',
          details: errorText
        },
        { status: response.status }
      )
    }

    const result = await response.json()
    
    return NextResponse.json({
      success: true,
      task_id: result.task_id,
      message: result.message || 'Анализ успешно запущен'
    })

  } catch (error) {
    console.error('Error starting analysis:', error)
    
    // Проверяем, доступен ли backend
    if (error instanceof TypeError && error.message.includes('fetch')) {
      return NextResponse.json(
        { 
          error: 'Backend сервер недоступен',
          details: 'Убедитесь, что FastAPI сервер запущен на порту 8000'
        },
        { status: 503 }
      )
    }
    
    return NextResponse.json(
      { 
        error: 'Внутренняя ошибка сервера',
        details: error instanceof Error ? error.message : 'Неизвестная ошибка'
      },
      { status: 500 }
    )
  }
}