import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    
    const profiles = formData.get('profiles') as File
    const transactions = formData.get('transactions') as File
    const transfers = formData.get('transfers') as File

    if (!profiles || !transactions || !transfers) {
      return NextResponse.json(
        { error: 'Все три файла обязательны' },
        { status: 400 }
      )
    }

    // Создаем папку для загруженных файлов
    const uploadDir = join(process.cwd(), 'uploads')
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true })
    }

    // Генерируем уникальные имена файлов
    const timestamp = Date.now()
    const profilesPath = join(uploadDir, `profiles_${timestamp}.${getFileExtension(profiles.name)}`)
    const transactionsPath = join(uploadDir, `transactions_${timestamp}.${getFileExtension(transactions.name)}`)
    const transfersPath = join(uploadDir, `transfers_${timestamp}.${getFileExtension(transfers.name)}`)

    // Сохраняем файлы
    const profilesBytes = await profiles.arrayBuffer()
    const transactionsBytes = await transactions.arrayBuffer()
    const transfersBytes = await transfers.arrayBuffer()

    await writeFile(profilesPath, Buffer.from(profilesBytes))
    await writeFile(transactionsPath, Buffer.from(transactionsBytes))
    await writeFile(transfersPath, Buffer.from(transfersBytes))

    return NextResponse.json({
      message: 'Файлы успешно загружены',
      profiles_path: profilesPath,
      transactions_path: transactionsPath,
      transfers_path: transfersPath
    })

  } catch (error) {
    console.error('Ошибка загрузки файлов:', error)
    return NextResponse.json(
      { error: 'Ошибка при загрузке файлов' },
      { status: 500 }
    )
  }
}

function getFileExtension(filename: string): string {
  return filename.split('.').pop() || 'csv'
}