import { NextRequest, NextResponse } from 'next/server'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8000'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { profiles_path, transactions_path, transfers_path } = body

    if (!profiles_path || !transactions_path || !transfers_path) {
      return NextResponse.json(
        { error: 'Все пути к файлам обязательны' },
        { status: 400 }
      )
    }

    // Отправляем запрос на валидацию в FastAPI backend
    const response = await fetch(`${BACKEND_URL}/validate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        profiles_path,
        transactions_path,
        transfers_path
      })
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Ошибка валидации' }))
      return NextResponse.json(
        { error: errorData.detail || errorData.error || 'Ошибка валидации файлов' },
        { status: response.status }
      )
    }

    const validationResults = await response.json()
    return NextResponse.json(validationResults)

  } catch (error) {
    console.error('Ошибка валидации:', error)
    
    // Проверяем, доступен ли backend
    if (error instanceof TypeError && error.message.includes('fetch')) {
      return NextResponse.json(
        { error: 'Backend сервер недоступен. Убедитесь, что FastAPI сервер запущен на порту 8000.' },
        { status: 503 }
      )
    }

    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера при валидации файлов' },
      { status: 500 }
    )
  }
}