import { NextRequest } from 'next/server'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8000'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const taskId = searchParams.get('task_id')

  if (!taskId) {
    return new Response('Task ID is required', { status: 400 })
  }

  // Создаем поток для Server-Sent Events
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder()
      
      // Функция для отправки данных клиенту
      const sendEvent = (data: any) => {
        const message = `data: ${JSON.stringify(data)}\n\n`
        controller.enqueue(encoder.encode(message))
      }

      // Функция для получения статуса от backend
      const checkStatus = async () => {
        try {
          const response = await fetch(`${BACKEND_URL}/status/${taskId}`)
          
          if (!response.ok) {
            if (response.status === 404) {
              sendEvent({
                status: 'failed',
                message: 'Задача не найдена',
                error: 'Task not found'
              })
              controller.close()
              return
            }
            
            throw new Error(`HTTP ${response.status}`)
          }

          const status = await response.json()
          sendEvent(status)

          // Если задача завершена или провалилась, закрываем поток
          if (status.status === 'completed' || status.status === 'failed') {
            controller.close()
            return
          }

          // Продолжаем проверять статус через 1 секунду
          setTimeout(checkStatus, 1000)

        } catch (error) {
          console.error('Error checking status:', error)
          
          sendEvent({
            status: 'failed',
            message: 'Ошибка соединения с backend сервером',
            error: error instanceof Error ? error.message : 'Unknown error'
          })
          
          controller.close()
        }
      }

      // Начинаем проверку статуса
      checkStatus()

      // Обработка закрытия соединения клиентом
      request.signal.addEventListener('abort', () => {
        controller.close()
      })
    }
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  })
}