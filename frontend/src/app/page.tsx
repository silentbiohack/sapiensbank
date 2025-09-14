'use client';

import Link from 'next/link';
import { ArrowRight, Brain, BarChart3, Shield, Zap, TrendingUp, Users, Upload, Sparkles, Target, Play, Eye } from 'lucide-react';
import { Button, FeatureCard } from '@/components/ui';

const features = [
  {
    icon: Brain,
    title: 'Машинное обучение',
    description: 'Продвинутые модели для прогнозов и сегментации клиентов'
  },
  {
    icon: BarChart3,
    title: 'Визуализация',
    description: 'Интерактивные дашборды и графики для наглядного анализа'
  },
  {
    icon: Shield,
    title: 'Безопасность',
    description: 'Защита данных корпоративного уровня с полным соответствием стандартам'
  },
  {
    icon: Zap,
    title: 'Быстродействие',
    description: 'Анализ миллионов транзакций за секунды с мгновенными результатами'
  },
  {
    icon: TrendingUp,
    title: 'Прогноз',
    description: 'Тренды на основе истории и поведенческих сигналов'
  },
  {
    icon: Users,
    title: 'Сегментация',
    description: 'Группировка клиентов по скрытым признакам и характеристикам'
  }
];

const steps = [
  {
    icon: Upload,
    title: 'Загрузка',
    description: 'Импортируйте данные из любых источников: CRM, банки, файлы'
  },
  {
    icon: Sparkles,
    title: 'Аналитика ИИ',
    description: 'Алгоритмы автоматически обрабатывают и анализируют данные'
  },
  {
    icon: Target,
    title: 'Инсайты',
    description: 'Получайте готовые рекомендации для принятия решений'
  }
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        {/* Modern gradient background with blur blobs */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-transparent" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221.5%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl" />
        
        <div className="container relative z-10 text-center">
          <div className="max-w-4xl mx-auto animate-fade-in">
            <h1 className="text-display text-gray-900 mb-6 animate-slide-up font-bold">
              Аналитика клиентов на базе ИИ — 
              <span className="text-[#635BFF]">быстро, безопасно, наглядно</span>
            </h1>
            <p className="text-subheading text-gray-600 mb-8 max-w-3xl mx-auto">
              Анализируйте поведение, находите паттерны и создавайте персональные предложения с помощью ИИ.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
               <Button size="lg" className="bg-[#635BFF] hover:bg-[#5146FF] text-white rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 space-x-2">
                 <Play className="h-5 w-5" />
                 <span>Начать анализ</span>
               </Button>
               <Button variant="outline" size="lg" className="bg-white border-[#635BFF] text-[#635BFF] hover:bg-[#635BFF] hover:text-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 space-x-2">
                 <Eye className="h-5 w-5" />
                 <span>Посмотреть демо</span>
               </Button>
             </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-[#F9FAFB] border-t border-gray-200">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-heading text-[#0F172A] mb-6 font-bold">
              Возможности платформы
            </h2>
            <p className="text-body text-[#475569] max-w-3xl mx-auto">
              Комплексное решение для анализа клиентских данных с использованием современных технологий ИИ
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {features.map((feature, index) => {
               const Icon = feature.icon;
               return (
                 <div
                   key={index}
                   className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 group"
                   style={{ animationDelay: `${index * 100}ms` }}
                 >
                   <div className="bg-slate-100 p-3 rounded-full w-fit mb-6">
                     <Icon className="h-6 w-6 text-[#635BFF]" />
                   </div>
                   <h3 className="text-xl font-semibold mb-4 text-[#0F172A]">
                     {feature.title}
                   </h3>
                   <p className="text-[#475569] leading-relaxed">
                     {feature.description}
                   </p>
                 </div>
               );
             })}
           </div>
        </div>
      </section>

      {/* How it works Section */}
      <section id="how-it-works" className="py-20 bg-white border-t border-gray-200">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-heading text-[#0F172A] mb-6 font-bold">
              Как это работает
            </h2>
            <p className="text-body text-[#475569] max-w-3xl mx-auto">
              Простой процесс от загрузки данных до получения готовых инсайтов за 3 шага
            </p>
          </div>
          
          <div className="relative max-w-5xl mx-auto">
            {/* Timeline line */}
            <div className="hidden md:block absolute top-10 left-0 right-0 h-0.5 bg-gray-200 z-0" />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={index}
                    className="relative text-center group animate-fade-in bg-white"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className="relative mb-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-[#635BFF] to-[#5146FF] rounded-2xl flex items-center justify-center mx-auto group-hover:shadow-lg group-hover:scale-105 transition-all duration-300">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-white border-2 border-[#635BFF] rounded-full flex items-center justify-center text-sm font-bold text-[#635BFF] shadow-md">
                        {index + 1}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-4 text-[#0F172A]">
                      {step.title}
                    </h3>
                    <p className="text-[#475569] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#635BFF] via-purple-600 to-blue-600 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221.5%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
        <div className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-heading text-white mb-6 font-bold">
              Готовы начать?
            </h2>
            <p className="text-body text-white/90 mb-8 max-w-2xl mx-auto">
              Присоединяйтесь к компаниям, которые уже используют наши решения для роста бизнеса и повышения эффективности
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <Button size="lg" className="bg-white text-[#635BFF] hover:bg-gray-50 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 space-x-2">
                 <Play className="h-5 w-5" />
                 <span>Начать анализ</span>
               </Button>
               <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white hover:text-[#635BFF] rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200">
                 Связаться с нами
               </Button>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-16 bg-[#0B0D12] text-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-gradient-to-br from-[#635BFF] to-[#5146FF] rounded-xl">
                  <BarChart3 className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-semibold text-white">Sapiens</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                Передовая платформа аналитики клиентов на базе искусственного интеллекта для современного бизнеса.
              </p>
              {/* Social icons */}
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-800 hover:bg-[#635BFF] rounded-full flex items-center justify-center transition-colors cursor-pointer">
                  <span className="text-sm font-semibold">Tw</span>
                </div>
                <div className="w-10 h-10 bg-gray-800 hover:bg-[#635BFF] rounded-full flex items-center justify-center transition-colors cursor-pointer">
                  <span className="text-sm font-semibold">Li</span>
                </div>
                <div className="w-10 h-10 bg-gray-800 hover:bg-[#635BFF] rounded-full flex items-center justify-center transition-colors cursor-pointer">
                  <span className="text-sm font-semibold">Gh</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Продукт</h3>
              <ul className="space-y-3 text-gray-400">
                <li><Link href="#features" className="hover:text-white transition-colors">Возможности</Link></li>
                <li><Link href="#demo" className="hover:text-white transition-colors">Демо</Link></li>
                <li><Link href="#pricing" className="hover:text-white transition-colors">Цены</Link></li>
                <li><Link href="#api" className="hover:text-white transition-colors">API</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Компания</h3>
              <ul className="space-y-3 text-gray-400">
                <li><Link href="#about" className="hover:text-white transition-colors">О нас</Link></li>
                <li><Link href="#contact" className="hover:text-white transition-colors">Контакты</Link></li>
                <li><Link href="#privacy" className="hover:text-white transition-colors">Политика</Link></li>
                <li><Link href="#careers" className="hover:text-white transition-colors">Карьера</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">&copy; 2025 Sapiens Analytics. Все права защищены.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#terms" className="text-gray-400 hover:text-white text-sm transition-colors">Условия использования</Link>
              <Link href="#privacy" className="text-gray-400 hover:text-white text-sm transition-colors">Конфиденциальность</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
