'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  X,
  Download,
  Eye,
  Database,
  Users,
  CreditCard,
  ArrowRight,
  Folder,
  Search,
  Settings,
  Import,
  FileDown,
  Plus,
  Trash2,
  Sparkles,
  Shield,
  Zap
} from 'lucide-react';
import Link from 'next/link';

interface FileMapping {
  role: string;
  file: string;
  status: 'found' | 'missing' | 'error';
  preview: string[];
}

interface FXRate {
  from: string;
  to: string;
  rate: number;
  date: string;
}

interface CategoryMapping {
  original: string;
  mapped: string;
  confidence: number;
}

const initialFileMappings: FileMapping[] = [
  {
    role: 'Профили клиентов',
    file: 'client_profiles.csv',
    status: 'found',
    preview: ['client_id,name,age,income,segment', '1001,Иван Петров,35,850000,Premium', '1002,Анна Сидорова,28,450000,Standard', '1003,Петр Козлов,42,1200000,VIP', '1004,Мария Иванова,31,680000,Premium']
  },
  {
    role: 'Транзакции',
    file: 'transactions.csv', 
    status: 'found',
    preview: ['transaction_id,client_id,amount,currency,date', 'T001,1001,15000,KZT,2024-01-15', 'T002,1002,8500,KZT,2024-01-15', 'T003,1001,25000,USD,2024-01-16', 'T004,1003,45000,KZT,2024-01-16']
  },
  {
    role: 'Переводы',
    file: 'transfers.csv',
    status: 'missing',
    preview: []
  }
];

const initialFXRates: FXRate[] = [
  { from: 'USD', to: 'KZT', rate: 450.5, date: '2024-01-15' },
  { from: 'EUR', to: 'KZT', rate: 485.2, date: '2024-01-15' },
  { from: 'RUB', to: 'KZT', rate: 4.8, date: '2024-01-15' }
];

const initialCategoryMappings: CategoryMapping[] = [
  { original: 'grocery_store', mapped: 'Продукты питания', confidence: 0.95 },
  { original: 'gas_station', mapped: 'Топливо', confidence: 0.92 },
  { original: 'restaurant', mapped: 'Рестораны', confidence: 0.88 },
  { original: 'pharmacy', mapped: 'Аптеки', confidence: 0.91 }
];

export default function DataPage() {
  const [folderPath, setFolderPath] = useState('/data/client_analysis');
  const [fileMappings, setFileMappings] = useState<FileMapping[]>(initialFileMappings);
  const [fxRates, setFXRates] = useState<FXRate[]>(initialFXRates);
  const [categoryMappings, setCategoryMappings] = useState<CategoryMapping[]>(initialCategoryMappings);
  const [isScanning, setIsScanning] = useState(false);

  const handleScanFolder = async () => {
    setIsScanning(true);
    // Simulate folder scanning
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsScanning(false);
  };

  const getStatusBadge = (status: FileMapping['status']) => {
    switch (status) {
      case 'found':
        return (
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400 border border-green-500/30">
            <CheckCircle className="w-3 h-3 mr-1" />
            Найден
          </div>
        );
      case 'missing':
        return (
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-500/20 text-red-400 border border-red-500/30">
            <AlertCircle className="w-3 h-3 mr-1" />
            Отсутствует
          </div>
        );
      case 'error':
        return (
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
            <AlertCircle className="w-3 h-3 mr-1" />
            Ошибка
          </div>
        );
    }
  };

  const addFXRate = () => {
    setFXRates([...fxRates, { from: '', to: 'KZT', rate: 0, date: new Date().toISOString().split('T')[0] }]);
  };

  const removeFXRate = (index: number) => {
    setFXRates(fxRates.filter((_, i) => i !== index));
  };

  const addCategoryMapping = () => {
    setCategoryMappings([...categoryMappings, { original: '', mapped: '', confidence: 0 }]);
  };

  const removeCategoryMapping = (index: number) => {
    setCategoryMappings(categoryMappings.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      {/* Floating elements */}
      <div className="absolute top-20 right-10 w-32 h-32 rounded-full bg-blue-400/20 blur-2xl float-animation" />
      <div className="absolute bottom-40 left-20 w-24 h-24 rounded-full bg-purple-400/15 blur-xl float-animation" style={{animationDelay: '3s'}} />
      
      <div className="container mx-auto px-6 py-12 max-w-7xl relative z-10">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-6 inline-flex items-center glass px-6 py-3 text-sm font-medium text-white/90 backdrop-blur-strong pulse-glow">
            <Database className="mr-2 h-4 w-4 text-blue-400" />
            Шаг 1 из 3
          </div>
          <h1 className="text-5xl font-bold text-white mb-6 text-shadow-modern">
            Управление <span className="text-gradient">данными</span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Настройте источники данных и конфигурацию для точного анализа финансового поведения клиентов
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
          {/* Data Source Card */}
          <div className="card-modern p-8">
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-glow">
                  <Folder className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-white">Источник данных</h2>
                  <p className="text-white/60">Выберите папку с данными и настройте сопоставление файлов</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {/* Folder Selection */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-white/80">Путь к папке с данными</label>
                <div className="flex gap-3">
                  <input 
                    value={folderPath}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFolderPath(e.target.value)}
                    className="input-modern flex-1"
                    placeholder="/path/to/data/folder"
                  />
                  <button 
                    onClick={handleScanFolder}
                    disabled={isScanning}
                    className="btn-modern px-6 flex items-center gap-2"
                  >
                    {isScanning ? (
                      <div className="loading-spinner w-4 h-4" />
                    ) : (
                      <Search className="h-4 w-4" />
                    )}
                    {isScanning ? 'Сканирование...' : 'Сканировать'}
                  </button>
                </div>
              </div>

              {/* File Mappings Table */}
              <div className="space-y-4">
                <label className="text-sm font-medium text-white/80">Сопоставление файлов</label>
                <div className="glass rounded-2xl overflow-hidden">
                  <div className="bg-white/5 px-6 py-4 border-b border-white/10">
                    <div className="grid grid-cols-12 gap-4 text-xs font-medium text-white/60 uppercase tracking-wide">
                      <div className="col-span-3">Роль</div>
                      <div className="col-span-3">Файл</div>
                      <div className="col-span-2">Статус</div>
                      <div className="col-span-4">Предпросмотр</div>
                    </div>
                  </div>
                  <div className="divide-y divide-white/10">
                    {fileMappings.map((mapping, index) => (
                      <div key={index} className="px-6 py-4 hover:bg-white/5 transition-colors duration-300">
                        <div className="grid grid-cols-12 gap-4 items-start">
                          <div className="col-span-3">
                            <div className="text-sm font-medium text-white">{mapping.role}</div>
                          </div>
                          <div className="col-span-3">
                            <div className="text-sm text-blue-400 font-mono">{mapping.file}</div>
                          </div>
                          <div className="col-span-2">
                            {getStatusBadge(mapping.status)}
                          </div>
                          <div className="col-span-4">
                            {mapping.preview.length > 0 ? (
                              <div className="space-y-1">
                                {mapping.preview.slice(0, 3).map((line, i) => (
                                  <div key={i} className="text-xs text-white/60 font-mono truncate">
                                    {line}
                                  </div>
                                ))}
                                {mapping.preview.length > 3 && (
                                  <div className="text-xs text-white/40">+{mapping.preview.length - 3} строк...</div>
                                )}
                              </div>
                            ) : (
                              <div className="text-xs text-white/40 italic">Нет данных</div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Configuration Card */}
          <div className="card-modern p-8">
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-glow">
                  <Settings className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-white">Конфигурация</h2>
                  <p className="text-white/60">Настройте валютные курсы и маппинг категорий</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              {/* FX Rates */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-white/80">Валютные курсы</label>
                  <div className="flex gap-2">
                    <button className="btn-outline text-xs px-3 py-2">
                      <Import className="h-3 w-3 mr-1" />
                      Import
                    </button>
                    <button className="btn-outline text-xs px-3 py-2">
                      <FileDown className="h-3 w-3 mr-1" />
                      Export
                    </button>
                  </div>
                </div>
                <div className="glass rounded-2xl overflow-hidden">
                  <div className="bg-white/5 px-4 py-3 border-b border-white/10">
                    <div className="grid grid-cols-12 gap-4 text-xs font-medium text-white/60 uppercase tracking-wide">
                      <div className="col-span-3">Из</div>
                      <div className="col-span-3">В</div>
                      <div className="col-span-3">Курс</div>
                      <div className="col-span-2">Дата</div>
                      <div className="col-span-1"></div>
                    </div>
                  </div>
                  <div className="divide-y divide-white/10 max-h-48 overflow-y-auto">
                    {fxRates.map((rate, index) => (
                      <div key={index} className="px-4 py-3 hover:bg-white/5 transition-colors duration-300">
                        <div className="grid grid-cols-12 gap-4 items-center">
                          <div className="col-span-3">
                            <input 
                              value={rate.from}
                              className="input-modern h-8 text-sm"
                              placeholder="USD"
                            />
                          </div>
                          <div className="col-span-3">
                            <input 
                              value={rate.to}
                              className="input-modern h-8 text-sm"
                              placeholder="KZT"
                            />
                          </div>
                          <div className="col-span-3">
                            <input 
                              type="number"
                              value={rate.rate}
                              className="input-modern h-8 text-sm"
                              placeholder="450.5"
                            />
                          </div>
                          <div className="col-span-2">
                            <input 
                              type="date"
                              value={rate.date}
                              className="input-modern h-8 text-sm"
                            />
                          </div>
                          <div className="col-span-1">
                            <button 
                              onClick={() => removeFXRate(index)}
                              className="w-8 h-8 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors flex items-center justify-center"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={addFXRate}
                  className="btn-outline text-sm px-4 py-2 w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Добавить курс
                </button>
              </div>

              {/* Category Mappings */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-white/80">Маппинг категорий</label>
                  <div className="flex gap-2">
                    <button className="btn-outline text-xs px-3 py-2">
                      <Import className="h-3 w-3 mr-1" />
                      Import
                    </button>
                    <button className="btn-outline text-xs px-3 py-2">
                      <FileDown className="h-3 w-3 mr-1" />
                      Export
                    </button>
                  </div>
                </div>
                <div className="glass rounded-2xl overflow-hidden">
                  <div className="bg-white/5 px-4 py-3 border-b border-white/10">
                    <div className="grid grid-cols-12 gap-4 text-xs font-medium text-white/60 uppercase tracking-wide">
                      <div className="col-span-4">Оригинал</div>
                      <div className="col-span-4">Маппинг</div>
                      <div className="col-span-3">Точность</div>
                      <div className="col-span-1"></div>
                    </div>
                  </div>
                  <div className="divide-y divide-white/10 max-h-48 overflow-y-auto">
                    {categoryMappings.map((mapping, index) => (
                      <div key={index} className="px-4 py-3 hover:bg-white/5 transition-colors duration-300">
                        <div className="grid grid-cols-12 gap-4 items-center">
                          <div className="col-span-4">
                            <input 
                              value={mapping.original}
                              className="input-modern h-8 text-sm font-mono"
                              placeholder="grocery_store"
                            />
                          </div>
                          <div className="col-span-4">
                            <input 
                              value={mapping.mapped}
                              className="input-modern h-8 text-sm"
                              placeholder="Продукты питания"
                            />
                          </div>
                          <div className="col-span-3">
                            <div className="flex items-center gap-2">
                              <div className="text-sm text-white">{(mapping.confidence * 100).toFixed(0)}%</div>
                              <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
                                  style={{ width: `${mapping.confidence * 100}%` }}
                                />
                              </div>
                            </div>
                          </div>
                          <div className="col-span-1">
                            <button 
                              onClick={() => removeCategoryMapping(index)}
                              className="w-8 h-8 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors flex items-center justify-center"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={addCategoryMapping}
                  className="btn-outline text-sm px-4 py-2 w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Добавить маппинг
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="card-modern p-8">
          <div className="flex flex-col sm:flex-row gap-6 justify-between items-center">
            <div className="flex gap-4">
              <button className="btn-outline px-6 py-3">
                <Download className="mr-2 h-4 w-4" />
                Сохранить конфиг
              </button>
            </div>
            
            <div className="flex gap-4">
              <button className="btn-outline px-6 py-3">
                Сбросить
              </button>
              <Link href="/run">
                <button className="btn-modern px-8 py-3 text-lg">
                  Далее: Запуск
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}