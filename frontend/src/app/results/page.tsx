"use client"

import React, { useState, useEffect } from 'react'
import {
  Search,
  Download,
  Eye,
  RefreshCw,
  Users,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  DollarSign,
  BarChart3,
  Activity,
  Target,
  Star,
  Award,
  Mail,
  Phone,
  User,
  Sparkles,
  Filter,
  ChevronLeft,
  ChevronRight,
  Edit,
  RotateCcw,
  FileText,
  PieChart,
  TrendingDown,
  X,
  Zap,
  Shield,
  Crown,
  Gem,
  Layers
} from 'lucide-react'

interface ClientResult {
  client_id: string
  name?: string
  email?: string
  phone?: string
  total_transactions: number
  total_amount: number
  avg_transaction: number
  segment?: string
  recommendations: Recommendation[]
  top4_products?: Array<{
    product: string
    score: number
    potential: number
  }>
  push_preview?: {
    text: string
    length: number
    has_exclamation: boolean
    has_caps: boolean
    format_valid: boolean
  }
}

interface Recommendation {
  product: string
  priority: 'high' | 'medium' | 'low'
  reason: string
  relevance_score: number
  potential_benefit: number
}

interface KPIData {
  total_clients: number
  processed_clients: number
  error_count: number
  avg_benefit: number
  segments: Array<{
    name: string
    count: number
    percentage: number
  }>
}

export default function ResultsPage() {
  const [results, setResults] = useState<ClientResult[]>([])
  const [filteredResults, setFilteredResults] = useState<ClientResult[]>([])
  const [kpiData, setKPIData] = useState<KPIData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedClient, setSelectedClient] = useState<ClientResult | null>(null)
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [filterSegment, setFilterSegment] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)

  useEffect(() => {
    loadResults()
    loadKPIData()
  }, [])

  useEffect(() => {
    let filtered = results
    
    if (searchTerm) {
      filtered = filtered.filter(client => 
        client.client_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (client.name && client.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (client.email && client.email.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }
    
    if (filterSegment !== 'all') {
      filtered = filtered.filter(client => client.segment === filterSegment)
    }
    
    setFilteredResults(filtered)
    setCurrentPage(1)
  }, [results, searchTerm, filterSegment])

  const loadResults = async () => {
    try {
      setLoading(true)
      // Simulate API call with mock data
      await new Promise(resolve => setTimeout(resolve, 1500))
      const mockData: ClientResult[] = [
        {
          client_id: 'CL001',
          name: 'Алексей Петров',
          email: 'alexey.petrov@email.com',
          phone: '+7 777 123 4567',
          total_transactions: 45,
          total_amount: 2850000,
          avg_transaction: 63333,
          segment: 'Premium',
          recommendations: [
            { product: 'Инвестиционный портфель', priority: 'high', reason: 'Высокий доход', relevance_score: 0.92, potential_benefit: 450000 },
            { product: 'Страхование жизни', priority: 'medium', reason: 'Семейный статус', relevance_score: 0.78, potential_benefit: 120000 }
          ],
          top4_products: [
            { product: 'Депозиты', score: 85, potential: 320000 },
            { product: 'Кредитные карты', score: 72, potential: 180000 },
            { product: 'Инвестиции', score: 68, potential: 450000 },
            { product: 'Страхование', score: 55, potential: 120000 }
          ],
          push_preview: {
            text: 'Алексей, специально для вас подготовлена персональная инвестиционная программа с доходностью до 18% годовых. Ваш потенциальный доход: 450 000 ₸!',
            length: 185,
            has_exclamation: true,
            has_caps: false,
            format_valid: true
          }
        },
        {
          client_id: 'CL002',
          name: 'Мария Иванова',
          email: 'maria.ivanova@email.com',
          total_transactions: 28,
          total_amount: 1450000,
          avg_transaction: 51786,
          segment: 'Standard',
          recommendations: [
            { product: 'Накопительный счет', priority: 'high', reason: 'Регулярные накопления', relevance_score: 0.88, potential_benefit: 85000 },
            { product: 'Кредитная карта', priority: 'medium', reason: 'Активные покупки', relevance_score: 0.65, potential_benefit: 45000 }
          ],
          top4_products: [
            { product: 'Переводы', score: 78, potential: 65000 },
            { product: 'Платежи', score: 65, potential: 35000 },
            { product: 'Накопления', score: 58, potential: 85000 },
            { product: 'Кредиты', score: 42, potential: 45000 }
          ]
        },
        {
          client_id: 'CL003',
          name: 'Дмитрий Козлов',
          email: 'dmitry.kozlov@email.com',
          total_transactions: 67,
          total_amount: 4200000,
          avg_transaction: 62687,
          segment: 'VIP',
          recommendations: [
            { product: 'Private Banking', priority: 'high', reason: 'Высокие обороты', relevance_score: 0.95, potential_benefit: 850000 },
            { product: 'Валютные операции', priority: 'high', reason: 'Международные переводы', relevance_score: 0.89, potential_benefit: 320000 }
          ],
          top4_products: [
            { product: 'Валютные операции', score: 92, potential: 650000 },
            { product: 'Инвестиции', score: 88, potential: 850000 },
            { product: 'Корпоративные услуги', score: 75, potential: 420000 },
            { product: 'Депозиты', score: 68, potential: 280000 }
          ]
        }
      ]
      setResults(mockData)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Неизвестная ошибка')
    } finally {
      setLoading(false)
    }
  }

  const loadKPIData = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      const mockKPI: KPIData = {
        total_clients: 1250,
        processed_clients: 1187,
        error_count: 12,
        avg_benefit: 285000,
        segments: [
          { name: 'Premium', count: 485, percentage: 38.8 },
          { name: 'Standard', count: 562, percentage: 45.0 },
          { name: 'VIP', count: 140, percentage: 11.2 },
          { name: 'Basic', count: 63, percentage: 5.0 }
        ]
      }
      setKPIData(mockKPI)
    } catch (err) {
      console.error('Ошибка загрузки KPI:', err)
    }
  }

  const downloadResults = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "ID,Name,Email,Transactions,Total Amount,Segment\n" +
      results.map(r => `${r.client_id},${r.name || ''},${r.email || ''},${r.total_transactions},${r.total_amount},${r.segment || ''}`).join("\n")
    
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", "results.csv")
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const downloadDiagnostics = () => {
    if (!selectedClient) return
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Product,Score,Potential\n" +
      (selectedClient.top4_products || []).map(p => `${p.product},${p.score},${p.potential}`).join("\n")
    
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", `diagnostics_top4_${selectedClient.client_id}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const downloadReport = () => {
    if (!selectedClient) return
    const reportData = {
      client: selectedClient,
      generated_at: new Date().toISOString(),
      recommendations: selectedClient.recommendations
    }
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(reportData, null, 2))
    const link = document.createElement("a")
    link.setAttribute("href", dataStr)
    link.setAttribute("download", `report_${selectedClient.client_id}.json`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const openClientDetails = (client: ClientResult) => {
    setSelectedClient(client)
    setIsSheetOpen(true)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('kk-KZ', {
      style: 'currency',
      currency: 'KZT',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getUniqueSegments = () => {
    const segments = results.map(r => r.segment).filter(Boolean)
    return [...new Set(segments)] as string[]
  }

  const getPaginatedResults = () => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return filteredResults.slice(startIndex, endIndex)
  }

  const totalPages = Math.ceil(filteredResults.length / itemsPerPage)

  const validatePushText = (text: string) => {
    const length = text.length
    const hasExclamation = (text.match(/!/g) || []).length === 1
    const hasCaps = /[A-ZА-Я]{2,}/.test(text)
    const formatValid = /\d{1,3}(\s\d{3})*\s₸/.test(text)
    
    return {
      length: length >= 180 && length <= 220,
      exclamation: hasExclamation,
      caps: !hasCaps,
      format: formatValid
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg relative overflow-hidden">
        <div className="absolute top-20 right-10 w-32 h-32 rounded-full bg-blue-400/20 blur-2xl float-animation" />
        <div className="absolute bottom-40 left-20 w-24 h-24 rounded-full bg-purple-400/15 blur-xl float-animation" style={{animationDelay: '3s'}} />
        
        <div className="container mx-auto px-6 py-12 max-w-7xl relative z-10">
          <div className="mb-12 text-center">
            <div className="loading-spinner w-16 h-16 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-white mb-4">Загрузка результатов анализа...</h2>
            <p className="text-white/60">Обрабатываем данные и формируем персональные рекомендации</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card-modern p-6 animate-pulse">
                <div className="h-4 bg-white/10 rounded mb-4" />
                <div className="h-8 bg-white/20 rounded mb-2" />
                <div className="h-2 bg-white/10 rounded" />
              </div>
            ))}
          </div>
          
          <div className="card-modern p-8 animate-pulse">
            <div className="h-6 bg-white/20 rounded mb-6" />
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-12 bg-white/10 rounded" />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      {/* Floating elements */}
      <div className="absolute top-20 right-10 w-32 h-32 rounded-full bg-blue-400/20 blur-2xl float-animation" />
      <div className="absolute bottom-40 left-20 w-24 h-24 rounded-full bg-purple-400/15 blur-xl float-animation" style={{animationDelay: '3s'}} />
      <div className="absolute top-1/2 left-10 w-20 h-20 rounded-full bg-green-400/10 blur-xl float-animation" style={{animationDelay: '6s'}} />
      
      <div className="container mx-auto px-6 py-12 max-w-7xl relative z-10">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="mb-6 inline-flex items-center glass px-6 py-3 text-sm font-medium text-white/90 backdrop-blur-strong pulse-glow">
              <Sparkles className="mr-2 h-4 w-4 text-purple-400" />
              Результаты анализа
            </div>
            <h1 className="text-5xl font-bold text-white mb-6 text-shadow-modern">
              Аналитика <span className="text-gradient">клиентов</span>
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Детальная аналитика поведения клиентов и персонализированные рекомендации для увеличения прибыли
            </p>
          </div>

          {error && (
            <div className="card-modern p-6 border-l-4 border-red-500">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-red-400" />
                <p className="text-red-300 font-medium">{error}</p>
              </div>
            </div>
          )}

          {/* KPI Dashboard */}
          {kpiData && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="card-modern p-6 group hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-glow">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-white">{kpiData.processed_clients}</p>
                    <p className="text-sm text-white/60">из {kpiData.total_clients}</p>
                  </div>
                </div>
                <p className="text-white/80 font-medium mb-2">Обработано клиентов</p>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-1000 ease-out"
                    style={{ width: `${(kpiData.processed_clients / kpiData.total_clients) * 100}%` }}
                  />
                </div>
              </div>

              <div className="card-modern p-6 group hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center shadow-glow">
                    <AlertTriangle className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-white">{kpiData.error_count}</p>
                    <p className="text-sm text-red-400">ошибок</p>
                  </div>
                </div>
                <p className="text-white/80 font-medium">Ошибки обработки</p>
              </div>

              <div className="card-modern p-6 group hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-glow">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-white">{formatCurrency(kpiData.avg_benefit)}</p>
                    <p className="text-sm text-green-400">средняя выгода</p>
                  </div>
                </div>
                <p className="text-white/80 font-medium">Потенциальная прибыль</p>
              </div>

              <div className="card-modern p-6 group hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-glow">
                    <PieChart className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-white">{kpiData.segments.length}</p>
                    <p className="text-sm text-purple-400">сегментов</p>
                  </div>
                </div>
                <p className="text-white/80 font-medium mb-3">Сегментация клиентов</p>
                <div className="space-y-2">
                  {kpiData.segments.slice(0, 2).map((segment, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span className="text-white/70">{segment.name}</span>
                      <span className="text-white font-medium">{segment.percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Controls */}
          <div className="card-modern p-6">
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/40" />
                  <input
                    placeholder="Поиск по ID, имени или email..."
                    value={searchTerm}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                    className="input-modern pl-12 w-full"
                  />
                </div>
                
                <div className="relative">
                  <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/40" />
                  <select
                    value={filterSegment}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFilterSegment(e.target.value)}
                    className="input-modern pl-12 pr-8 min-w-[180px] appearance-none"
                  >
                    <option value="all">Все сегменты</option>
                    {getUniqueSegments().map(segment => (
                      <option key={segment} value={segment}>{segment}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={downloadResults} 
                  className="btn-outline px-4 py-2 flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Скачать CSV
                </button>
                <button 
                  onClick={loadResults} 
                  className="btn-modern px-4 py-2 flex items-center gap-2"
                >
                  <RefreshCw className="h-4 w-4" />
                  Обновить
                </button>
              </div>
            </div>
          </div>

          {/* Results Table */}
          <div className="card-modern overflow-hidden">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-white flex items-center gap-3">
                    <Layers className="h-6 w-6 text-blue-400" />
                    Результаты по клиентам
                  </h2>
                  <p className="text-white/60 mt-2">
                    Детальная информация по каждому клиенту с персональными рекомендациями
                  </p>
                </div>
                <div className="glass px-4 py-2 rounded-xl">
                  <span className="text-white font-medium">{filteredResults.length}</span>
                  <span className="text-white/60 ml-1">из {results.length}</span>
                </div>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/5 border-b border-white/10">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-white/80">Клиент</th>
                    <th className="text-left py-4 px-6 font-semibold text-white/80">Активность</th>
                    <th className="text-left py-4 px-6 font-semibold text-white/80">Сумма</th>
                    <th className="text-left py-4 px-6 font-semibold text-white/80">Рекомендации</th>
                    <th className="text-left py-4 px-6 font-semibold text-white/80">Сегмент</th>
                    <th className="text-right py-4 px-6 font-semibold text-white/80">Действия</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredResults.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-16">
                        <div className="flex flex-col items-center">
                          <Search className="h-16 w-16 text-white/20 mb-4" />
                          <h3 className="text-xl font-medium text-white mb-2">
                            {results.length === 0 ? 'Нет результатов анализа' : 'Клиенты не найдены'}
                          </h3>
                          <p className="text-white/60">
                            {results.length === 0 
                              ? 'Запустите анализ данных для получения результатов'
                              : 'Попробуйте изменить параметры поиска или фильтры'
                            }
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    getPaginatedResults().map((client) => (
                      <tr key={client.client_id} className="hover:bg-white/5 transition-colors group">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-glow group-hover:scale-110 transition-transform">
                              {(client.name || client.client_id).charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <div className="font-semibold text-white">
                                {client.name || 'Не указано'}
                              </div>
                              <div className="text-sm text-blue-400 font-mono">
                                {client.client_id}
                              </div>
                              {client.email && (
                                <div className="text-sm text-white/60 flex items-center gap-1 mt-1">
                                  <Mail className="h-3 w-3" />
                                  {client.email}
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div>
                            <div className="font-semibold text-white flex items-center gap-2">
                              <BarChart3 className="h-4 w-4 text-green-400" />
                              {client.total_transactions} транзакций
                            </div>
                            <div className="text-sm text-white/60">
                              ср. {formatCurrency(client.avg_transaction)}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="font-bold text-xl text-green-400">
                            {formatCurrency(client.total_amount)}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex flex-wrap gap-2">
                            {client.recommendations.slice(0, 2).map((rec, index) => {
                              const priorityColors = {
                                high: 'bg-red-500/20 text-red-400 border-red-500/30',
                                medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
                                low: 'bg-green-500/20 text-green-400 border-green-500/30'
                              }
                              return (
                                <div 
                                  key={index} 
                                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${priorityColors[rec.priority]}`}
                                >
                                  {rec.product}
                                </div>
                              )
                            })}
                            {client.recommendations.length > 2 && (
                              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/60 border border-white/20">
                                +{client.recommendations.length - 2}
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          {client.segment && (
                            <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-500/20 text-purple-400 border border-purple-500/30">
                              {client.segment === 'VIP' && <Crown className="w-3 h-3 mr-1" />}
                              {client.segment === 'Premium' && <Gem className="w-3 h-3 mr-1" />}
                              {client.segment === 'Standard' && <Shield className="w-3 h-3 mr-1" />}
                              {client.segment}
                            </div>
                          )}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={() => openClientDetails(client)}
                            className="btn-outline px-4 py-2 flex items-center gap-2 ml-auto"
                          >
                            <Eye className="h-4 w-4" />
                            Детали
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-white/10">
                <div className="text-sm text-white/60">
                  Показано {((currentPage - 1) * itemsPerPage) + 1}-{Math.min(currentPage * itemsPerPage, filteredResults.length)} из {filteredResults.length}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="btn-outline px-3 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="text-sm text-white px-4 py-2">
                    {currentPage} из {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="btn-outline px-3 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Client Details Modal */}
          {isSheetOpen && selectedClient && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsSheetOpen(false)} />
              <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto card-modern p-8">
                <button
                  onClick={() => setIsSheetOpen(false)}
                  className="absolute top-6 right-6 w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
                
                <div className="mb-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-glow">
                      {(selectedClient.name || selectedClient.client_id).charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-white">Профиль клиента</h2>
                      <p className="text-blue-400 font-mono text-lg">ID: {selectedClient.client_id}</p>
                    </div>
                  </div>
                  {selectedClient.segment && (
                    <div className="inline-flex items-center px-4 py-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
                      <Target className="mr-2 h-4 w-4" />
                      Сегмент: {selectedClient.segment}
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Basic Information */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-white">
                        <User className="h-5 w-5 text-blue-400" />
                        Основная информация
                      </h3>
                      <div className="glass p-6 rounded-2xl space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm text-white/60">Имя</label>
                            <p className="font-semibold text-white">{selectedClient.name || 'Не указано'}</p>
                          </div>
                          <div>
                            <label className="text-sm text-white/60 flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              Email
                            </label>
                            <p className="font-semibold text-white">{selectedClient.email || 'Не указано'}</p>
                          </div>
                          <div>
                            <label className="text-sm text-white/60 flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              Телефон
                            </label>
                            <p className="font-semibold text-white">{selectedClient.phone || 'Не указано'}</p>
                          </div>
                          <div>
                            <label className="text-sm text-white/60 flex items-center gap-1">
                              <Target className="h-3 w-3" />
                              Сегмент
                            </label>
                            <p className="font-semibold text-white">{selectedClient.segment || 'Не определен'}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div>
                      <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-white">
                        <Zap className="h-5 w-5 text-yellow-400" />
                        Рекомендации
                      </h3>
                      <div className="space-y-3">
                        {selectedClient.recommendations.map((rec, index) => {
                          const priorityColors = {
                            high: 'border-l-red-500 bg-red-500/10',
                            medium: 'border-l-yellow-500 bg-yellow-500/10',
                            low: 'border-l-green-500 bg-green-500/10'
                          }
                          return (
                            <div key={index} className={`glass p-4 rounded-xl border-l-4 ${priorityColors[rec.priority]}`}>
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-semibold text-white">{rec.product}</h4>
                                <div className="text-sm text-white/60">{(rec.relevance_score * 100).toFixed(0)}%</div>
                              </div>
                              <p className="text-white/70 text-sm mb-2">{rec.reason}</p>
                              <div className="text-green-400 font-semibold">
                                Потенциал: {formatCurrency(rec.potential_benefit)}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Top-4 Products */}
                    {selectedClient.top4_products && (
                      <div>
                        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-white">
                          <BarChart3 className="h-5 w-5 text-green-400" />
                          Top-4 продукта
                        </h3>
                        <div className="space-y-3">
                          {selectedClient.top4_products.map((product, index) => (
                            <div key={index} className="glass p-4 rounded-xl">
                              <div className="flex justify-between items-center mb-3">
                                <span className="font-semibold text-white">{product.product}</span>
                                <span className="text-sm text-green-400 font-bold">{product.score}%</span>
                              </div>
                              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mb-2">
                                <div 
                                  className="h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-1000 ease-out" 
                                  style={{ width: `${product.score}%` }}
                                />
                              </div>
                              <div className="text-xs text-white/60">
                                Потенциал: {formatCurrency(product.potential)}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Push Preview */}
                    {selectedClient.push_preview && (
                      <div>
                        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-white">
                          <FileText className="h-5 w-5 text-purple-400" />
                          Превью пуша
                        </h3>
                        <div className="glass p-6 rounded-xl">
                          <div className="mb-4">
                            <p className="text-white font-medium mb-4 leading-relaxed">{selectedClient.push_preview.text}</p>
                            <div className="flex flex-wrap gap-2">
                              {(() => {
                                const validation = validatePushText(selectedClient.push_preview?.text || '')
                                return (
                                  <>
                                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${
                                      validation.length ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'
                                    }`}>
                                      Длина: {selectedClient.push_preview?.length || 0} {validation.length ? '✓' : '✗'}
                                    </div>
                                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${
                                      validation.exclamation ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'
                                    }`}>
                                      Восклицание {validation.exclamation ? '✓' : '✗'}
                                    </div>
                                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${
                                      validation.caps ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'
                                    }`}>
                                      Без КАПС {validation.caps ? '✓' : '✗'}
                                    </div>
                                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${
                                      validation.format ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'
                                    }`}>
                                      Формат ₸ {validation.format ? '✓' : '✗'}
                                    </div>
                                  </>
                                )
                              })()} 
                            </div>
                          </div>
                          <div className="flex gap-3">
                            <button className="btn-modern px-4 py-2 flex items-center gap-2">
                              <RotateCcw className="h-4 w-4" />
                              Перегенерировать
                            </button>
                            <button className="btn-outline px-4 py-2 flex items-center gap-2">
                              <Edit className="h-4 w-4" />
                              Редактировать
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Export Section */}
                    <div>
                      <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-white">
                        <Download className="h-5 w-5 text-orange-400" />
                        Экспорт данных
                      </h3>
                      <div className="space-y-3">
                        <button 
                          onClick={downloadResults}
                          className="btn-outline w-full justify-start px-4 py-3 flex items-center gap-3"
                        >
                          <FileText className="h-5 w-5" />
                          <div className="text-left">
                            <div className="font-medium">result.csv</div>
                            <div className="text-sm text-white/60">Общие результаты анализа</div>
                          </div>
                        </button>
                        <button 
                          onClick={downloadDiagnostics}
                          className="btn-outline w-full justify-start px-4 py-3 flex items-center gap-3"
                        >
                          <BarChart3 className="h-5 w-5" />
                          <div className="text-left">
                            <div className="font-medium">diagnostics_top4.csv</div>
                            <div className="text-sm text-white/60">Топ-4 продукта клиента</div>
                          </div>
                        </button>
                        <button 
                          onClick={downloadReport}
                          className="btn-outline w-full justify-start px-4 py-3 flex items-center gap-3"
                        >
                          <FileText className="h-5 w-5" />
                          <div className="text-left">
                            <div className="font-medium">report.json</div>
                            <div className="text-sm text-white/60">Полный отчет по клиенту</div>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}