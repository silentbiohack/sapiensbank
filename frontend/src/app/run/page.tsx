'use client';

import { useState, useEffect } from 'react';
import { 
  Play, 
  Square, 
  CheckCircle, 
  AlertCircle, 
  Clock,
  BarChart3,
  FileText,
  Users,
  TrendingUp,
  Zap,
  Brain,
  Target,
  ArrowRight,
  Activity,
  Cpu,
  Database,
  Search,
  Download,
  Calendar,
  DollarSign,
  Layers,
  Send,
  FileOutput
} from 'lucide-react';
import Link from 'next/link';

interface AnalysisStatus {
  status: 'idle' | 'running' | 'completed' | 'error';
  progress: number;
  currentStep: string;
  logs: string[];
  taskId?: string;
  results?: {
    totalClients: number;
    processedTransactions: number;
    generatedRecommendations: number;
    averageScore: number;
    dateRange: string;
  };
}

const analysisSteps = [
  {
    name: 'Загрузка',
    description: 'Чтение и валидация данных',
    icon: Database,
    status: 'pending'
  },
  {
    name: 'Нормализация',
    description: 'Очистка и структурирование',
    icon: Cpu,
    status: 'pending'
  },
  {
    name: 'Продукты',
    description: 'Анализ финансовых продуктов',
    icon: Layers,
    status: 'pending'
  },
  {
    name: 'Пуши',
    description: 'Генерация рекомендаций',
    icon: Send,
    status: 'pending'
  },
  {
    name: 'Экспорт',
    description: 'Подготовка результатов',
    icon: FileOutput,
    status: 'pending'
  }
];

export default function RunPage() {
  const [analysis, setAnalysis] = useState<AnalysisStatus>({
    status: 'idle',
    progress: 0,
    currentStep: 'Готов к запуску',
    logs: []
  });

  const [eventSource, setEventSource] = useState<EventSource | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const startAnalysis = async () => {
    try {
      const response = await fetch('/api/analysis/start', {
        method: 'POST'
      });
      
      if (!response.ok) {
        throw new Error('Не удалось запустить анализ');
      }
      
      const { taskId } = await response.json();
      
      setAnalysis(prev => ({
        ...prev,
        status: 'running',
        taskId,
        logs: [...prev.logs, '[INFO] Анализ запущен...', '[INFO] Инициализация системы...', '[INFO] Подключение к базе данных...']
      }));
      
      // Simulate progress updates
      const progressInterval = setInterval(() => {
        setAnalysis(prev => {
          if (prev.progress >= 100) {
            clearInterval(progressInterval);
            return {
              ...prev,
              status: 'completed',
              progress: 100,
              currentStep: 'Анализ завершен',
              logs: [...prev.logs, '[SUCCESS] Анализ успешно завершен!', '[INFO] Результаты готовы к просмотру'],
              results: {
                totalClients: 1247,
                processedTransactions: 45892,
                generatedRecommendations: 3841,
                averageScore: 8.7,
                dateRange: '2024-01-01 - 2024-01-31'
              }
            };
          }
          
          const newProgress = Math.min(prev.progress + Math.random() * 15, 100);
          const stepIndex = Math.floor(newProgress / 20);
          const currentStepName = analysisSteps[Math.min(stepIndex, analysisSteps.length - 1)]?.name || 'Завершение';
          
          const logMessages = [
            `[INFO] Обработка данных: ${newProgress.toFixed(1)}%`,
            `[INFO] Переход к этапу: ${currentStepName}`,
            `[DEBUG] Обработано записей: ${Math.floor(newProgress * 458)}`,
            `[INFO] Анализ паттернов поведения...`,
            `[INFO] Генерация персонализированных рекомендаций...`
          ];
          
          return {
            ...prev,
            progress: newProgress,
            currentStep: `Этап: ${currentStepName}`,
            logs: [...prev.logs, logMessages[Math.floor(Math.random() * logMessages.length)]]
          };
        });
      }, 1500);
      
    } catch (error) {
      setAnalysis(prev => ({
        ...prev,
        status: 'error',
        logs: [...prev.logs, `[ERROR] ${error instanceof Error ? error.message : 'Неизвестная ошибка'}`]
      }));
    }
  };

  const stopAnalysis = () => {
    if (eventSource) {
      eventSource.close();
      setEventSource(null);
    }
    
    setAnalysis(prev => ({
      ...prev,
      status: 'idle',
      progress: 0,
      currentStep: 'Анализ остановлен',
      logs: [...prev.logs, '[WARNING] Анализ остановлен пользователем']
    }));
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (eventSource) {
        eventSource.close();
      }
    };
  }, [eventSource]);

  const getStepStatus = (index: number) => {
    const stepProgress = (analysis.progress / 100) * analysisSteps.length;
    if (stepProgress > index + 1) return 'completed';
    if (stepProgress > index) return 'active';
    return 'pending';
  };

  const filteredLogs = analysis.logs.filter(log => 
    log.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)] animate-pulse-slow"></div>
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      {/* Floating orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-float-delayed"></div>
      
      <div className="container mx-auto px-6 py-8 max-w-7xl relative z-10">
        {/* Header */}
        <div className="mb-12">
          <div className="mb-4 inline-flex items-center rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 px-6 py-3 text-sm font-medium text-purple-300 ring-1 ring-purple-500/20 backdrop-blur-sm">
            <Activity className="mr-2 h-4 w-4" />
            Шаг 2 из 3
          </div>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-6 animate-gradient">
            Запуск анализа
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl leading-relaxed">
            Запустите интеллектуальный анализ финансового поведения клиентов и отслеживайте прогресс в реальном времени
          </p>
        </div>

        {/* Progress Stepper */}
        <div className="mb-12">
          <div className="flex items-center justify-between relative">
            {/* Progress Line */}
            <div className="absolute top-6 left-0 right-0 h-1 bg-gradient-to-r from-slate-800 to-slate-700 rounded-full z-0">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000 ease-out shadow-lg shadow-purple-500/50"
                style={{ width: `${(analysis.progress / 100) * 100}%` }}
              />
            </div>
            
            {analysisSteps.map((step, index) => {
              const Icon = step.icon;
              const status = getStepStatus(index);
              
              return (
                <div key={index} className="flex flex-col items-center relative z-10">
                  <div className={`
                    w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 border-2 backdrop-blur-sm
                    ${status === 'completed' 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-purple-400 text-white shadow-lg shadow-purple-500/50 scale-110'
                : status === 'active'
                ? 'bg-gradient-to-r from-slate-800 to-slate-700 border-purple-400 text-purple-300 animate-pulse shadow-lg shadow-purple-500/30'
                : 'bg-glass border-slate-600 text-slate-400 hover:border-slate-500 transition-colors'
                    }
                  `}>
                    {status === 'completed' ? (
                      <CheckCircle className="h-7 w-7" />
                    ) : (
                      <Icon className="h-7 w-7" />
                    )}
                  </div>
                  <div className="mt-4 text-center">
                    <div className={`text-sm font-semibold ${
                      status === 'active' ? 'text-purple-300' : 
                      status === 'completed' ? 'text-white' : 'text-slate-400'
                    }`}>
                      {step.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-1 max-w-20">
                      {step.description}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Column - KPI Cards & Controls */}
          <div className="xl:col-span-1 space-y-6">
            {/* KPI Summary Cards */}
            <div className="grid grid-cols-1 gap-4">
              <div className="glass-card p-6 hover-lift">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-white mb-1">
                      {analysis.results?.totalClients || '1,247'}
                    </div>
                    <div className="text-sm text-slate-400">Клиентов</div>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 ring-1 ring-blue-500/30">
                    <Users className="h-7 w-7 text-blue-400" />
                  </div>
                </div>
              </div>

              <div className="glass-card p-6 hover-lift">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-white mb-1">
                      {analysis.results?.processedTransactions?.toLocaleString() || '45,892'}
                    </div>
                    <div className="text-sm text-slate-400">Транзакций</div>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 ring-1 ring-green-500/30">
                    <DollarSign className="h-7 w-7 text-green-400" />
                  </div>
                </div>
              </div>

              <div className="glass-card p-6 hover-lift">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-white mb-1">
                      {analysis.results?.dateRange || '2024-01-01'}
                    </div>
                    <div className="text-sm text-slate-400">Период</div>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 ring-1 ring-purple-500/30">
                    <Calendar className="h-7 w-7 text-purple-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Status & Control Panel */}
            <div className="glass-card p-6 hover-lift">
              <div className="mb-6">
                <div className="flex items-center gap-3 text-white mb-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 ring-1 ring-purple-500/30">
                    <Zap className="h-6 w-6 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold">Управление</h3>
                </div>
                <p className="text-slate-400">{analysis.currentStep}</p>
              </div>
              
              <div className="space-y-6">
                {/* Progress */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-300 font-medium">Прогресс</span>
                    <span className="text-purple-400 font-semibold">{analysis.progress.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500 shadow-lg shadow-purple-500/50"
                      style={{ width: `${analysis.progress}%` }}
                    />
                  </div>
                </div>

                {/* Status Badge */}
                <div className="flex items-center justify-between">
                  <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                    analysis.status === 'running' ? 'bg-blue-500/20 text-blue-300 ring-1 ring-blue-500/30' :
                    analysis.status === 'completed' ? 'bg-green-500/20 text-green-300 ring-1 ring-green-500/30' :
                    analysis.status === 'error' ? 'bg-red-500/20 text-red-300 ring-1 ring-red-500/30' :
                    'bg-slate-500/20 text-slate-300 ring-1 ring-slate-500/30'
                  }`}>
                    {analysis.status === 'idle' && 'Ожидание'}
                    {analysis.status === 'running' && 'Выполняется'}
                    {analysis.status === 'completed' && 'Завершен'}
                    {analysis.status === 'error' && 'Ошибка'}
                  </div>
                  
                  {analysis.taskId && (
                    <span className="text-xs text-slate-500 font-mono">
                      ID: {analysis.taskId.slice(0, 8)}
                    </span>
                  )}
                </div>

                {/* Control Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={startAnalysis}
                    disabled={analysis.status === 'running'}
                    className="w-full btn-primary flex items-center justify-center gap-2 text-lg font-semibold py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Play className="h-5 w-5" />
                    {analysis.status === 'running' ? 'Анализ выполняется...' : 'Запустить анализ'}
                  </button>
                  
                  {analysis.status === 'running' && (
                    <button
                      onClick={stopAnalysis}
                      className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30 hover:border-red-500/50 rounded-2xl py-4 font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <Square className="h-4 w-4" />
                      Остановить
                    </button>
                  )}
                  
                  {analysis.status === 'completed' && (
                    <Link href="/results" className="block">
                      <button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-2xl py-4 font-semibold transition-all duration-300 shadow-lg shadow-green-500/25 hover:shadow-green-500/40 flex items-center justify-center gap-2">
                        <BarChart3 className="h-5 w-5" />
                        Посмотреть результаты
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Real-time Log Window */}
          <div className="xl:col-span-2">
            <div className="glass-card p-6 h-[700px] flex flex-col hover-lift">
              <div className="mb-6 flex-shrink-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3 text-white">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 ring-1 ring-cyan-500/30">
                      <FileText className="h-6 w-6 text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">Лог-окно</h3>
                      {analysis.status === 'running' && (
                        <div className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full ring-1 ring-blue-500/30 animate-pulse mt-1">
                          Активно
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        placeholder="Поиск в логах..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-64 bg-slate-800/50 border border-slate-600 text-slate-200 placeholder:text-slate-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 rounded-xl px-4 py-2 transition-all duration-300"
                      />
                    </div>
                    <button className="p-2 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-600 hover:border-slate-500 rounded-xl transition-all duration-300">
                      <Download className="h-4 w-4 text-slate-400" />
                    </button>
                  </div>
                </div>
                <p className="text-slate-400">
                  Детальная информация о ходе выполнения анализа в реальном времени
                </p>
              </div>
              
              <div className="flex-1 overflow-hidden">
                <div className="h-full overflow-y-auto scrollbar-thin scrollbar-track-slate-800 scrollbar-thumb-slate-600">
                  <div className="space-y-2 font-mono text-sm">
                    {filteredLogs.length === 0 && analysis.logs.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-slate-400 py-16">
                        <Activity className="h-16 w-16 mb-4 text-slate-500" />
                        <p className="text-xl font-medium mb-2 text-slate-300">Ожидание запуска анализа</p>
                        <p className="text-sm text-center max-w-md">
                          Логи и детальная информация о прогрессе появятся здесь после запуска анализа
                        </p>
                      </div>
                    ) : filteredLogs.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-slate-400 py-16">
                        <Search className="h-16 w-16 mb-4 text-slate-500" />
                        <p className="text-xl font-medium mb-2 text-slate-300">Ничего не найдено</p>
                        <p className="text-sm text-center max-w-md">
                          Попробуйте изменить поисковый запрос
                        </p>
                      </div>
                    ) : (
                      filteredLogs.map((log, index) => {
                        const isError = log.includes('[ERROR]');
                        const isWarning = log.includes('[WARNING]');
                        const isSuccess = log.includes('[SUCCESS]');
                        const isInfo = log.includes('[INFO]');
                        const isDebug = log.includes('[DEBUG]');
                        
                        return (
                          <div key={index} className={`
                            group p-4 rounded-xl border-l-4 transition-all duration-300 hover:bg-slate-800/30
                            ${isError ? 'bg-red-500/10 border-red-500' :
                              isWarning ? 'bg-yellow-500/10 border-yellow-500' :
                              isSuccess ? 'bg-green-500/10 border-green-500' :
                              isInfo ? 'bg-blue-500/10 border-blue-500' :
                              isDebug ? 'bg-purple-500/10 border-purple-500' :
                              'bg-slate-800/20 border-slate-600'
                            }
                          `}>
                            <div className="flex items-start gap-3">
                              <span className={`
                                font-medium text-xs mt-0.5 min-w-[80px]
                                ${isError ? 'text-red-400' :
                                  isWarning ? 'text-yellow-400' :
                                  isSuccess ? 'text-green-400' :
                                  isInfo ? 'text-blue-400' :
                                  isDebug ? 'text-purple-400' :
                                  'text-slate-500'
                                }
                              `}>
                                [{new Date().toLocaleTimeString()}]
                              </span>
                              <span className={`
                                leading-relaxed
                                ${isError ? 'text-red-300' :
                                  isWarning ? 'text-yellow-300' :
                                  isSuccess ? 'text-green-300' :
                                  'text-slate-300'
                                }
                              `}>
                                {log}
                              </span>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Alerts */}
        {analysis.status === 'completed' && (
          <div className="mt-8 p-6 bg-green-500/10 border border-green-500/20 rounded-2xl backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
              <div className="text-green-300">
                <strong>Анализ успешно завершен!</strong> Все данные обработаны и персонализированные рекомендации готовы к просмотру. 
                Перейдите к результатам для детального изучения.
              </div>
            </div>
          </div>
        )}
        
        {analysis.status === 'error' && (
          <div className="mt-8 p-6 bg-red-500/10 border border-red-500/20 rounded-2xl backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-400 mt-0.5" />
              <div className="text-red-300">
                <strong>Произошла ошибка во время анализа.</strong> Проверьте логи выше для получения подробной информации 
                о проблеме. Попробуйте запустить анализ повторно.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}