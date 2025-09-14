import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { parse } from 'csv-parse/sync'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8000'

export async function GET(request: NextRequest) {
  try {
    // Сначала пытаемся получить результаты от backend
    try {
      const response = await fetch(`${BACKEND_URL}/results`)
      
      if (response.ok) {
        const data = await response.json()
        return NextResponse.json(data)
      }
    } catch (backendError) {
      console.log('Backend недоступен, пытаемся загрузить из файла')
    }

    // Если backend недоступен, пытаемся загрузить из локального файла
    const resultsPath = path.join(process.cwd(), 'uploads', 'analysis_results.csv')
    
    if (!fs.existsSync(resultsPath)) {
      return NextResponse.json(
        { 
          error: 'Результаты анализа не найдены',
          details: 'Запустите анализ для получения результатов'
        },
        { status: 404 }
      )
    }

    // Читаем CSV файл
    const csvContent = fs.readFileSync(resultsPath, 'utf-8')
    const records = parse(csvContent, {
      columns: true,
      skip_empty_lines: true
    })

    // Преобразуем данные в нужный формат
    const clientsMap = new Map()
    
    records.forEach((record: any) => {
      const clientId = record.client_id
      
      if (!clientsMap.has(clientId)) {
        clientsMap.set(clientId, {
          client_id: clientId,
          name: record.client_name || undefined,
          email: record.client_email || undefined,
          phone: record.client_phone || undefined,
          total_transactions: parseInt(record.total_transactions) || 0,
          total_amount: parseFloat(record.total_amount) || 0,
          avg_transaction: parseFloat(record.avg_transaction) || 0,
          segment: record.segment || undefined,
          recommendations: []
        })
      }
      
      // Добавляем рекомендацию
      if (record.product && record.relevance_score) {
        const client = clientsMap.get(clientId)
        client.recommendations.push({
          product: record.product,
          relevance_score: parseFloat(record.relevance_score) || 0,
          potential_benefit: parseFloat(record.potential_benefit) || 0,
          reason: record.reason || 'Рекомендация на основе анализа',
          priority: getPriority(parseFloat(record.relevance_score) || 0)
        })
      }
    })

    const results = Array.from(clientsMap.values())
    
    return NextResponse.json({
      success: true,
      results: results,
      total_clients: results.length,
      total_recommendations: results.reduce((sum, client) => sum + client.recommendations.length, 0)
    })

  } catch (error) {
    console.error('Error loading results:', error)
    
    return NextResponse.json(
      { 
        error: 'Ошибка загрузки результатов',
        details: error instanceof Error ? error.message : 'Неизвестная ошибка'
      },
      { status: 500 }
    )
  }
}

function getPriority(score: number): 'high' | 'medium' | 'low' {
  if (score >= 70) return 'high'
  if (score >= 40) return 'medium'
  return 'low'
}