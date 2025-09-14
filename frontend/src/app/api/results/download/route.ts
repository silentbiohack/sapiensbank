import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8000'

export async function GET(request: NextRequest) {
  try {
    // Сначала пытаемся получить файл от backend
    try {
      const response = await fetch(`${BACKEND_URL}/download-results`)
      
      if (response.ok) {
        const blob = await response.blob()
        const buffer = Buffer.from(await blob.arrayBuffer())
        
        return new NextResponse(buffer, {
          headers: {
            'Content-Type': 'text/csv; charset=utf-8',
            'Content-Disposition': `attachment; filename="analysis_results_${new Date().toISOString().split('T')[0]}.csv"`,
            'Cache-Control': 'no-cache'
          }
        })
      }
    } catch (backendError) {
      console.log('Backend недоступен, пытаемся загрузить локальный файл')
    }

    // Если backend недоступен, пытаемся загрузить локальный файл
    const resultsPath = path.join(process.cwd(), 'uploads', 'analysis_results.csv')
    
    if (!fs.existsSync(resultsPath)) {
      return NextResponse.json(
        { 
          error: 'Файл результатов не найден',
          details: 'Запустите анализ для создания файла результатов'
        },
        { status: 404 }
      )
    }

    // Читаем локальный файл
    const fileBuffer = fs.readFileSync(resultsPath)
    
    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="analysis_results_${new Date().toISOString().split('T')[0]}.csv"`,
        'Cache-Control': 'no-cache'
      }
    })

  } catch (error) {
    console.error('Error downloading results:', error)
    
    return NextResponse.json(
      { 
        error: 'Ошибка скачивания файла',
        details: error instanceof Error ? error.message : 'Неизвестная ошибка'
      },
      { status: 500 }
    )
  }
}