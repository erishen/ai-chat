import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

import { ErrorBoundary } from '@/components/ErrorBoundary'
import { ThemeProvider } from '@/components/theme'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Chat - 智能聊天与 RAG 知识库',
  description:
    '基于 Next.js 15 和 Vercel AI SDK 构建的 AI 应用，支持多轮对话与流式响应，并内置 RAG 文档知识库：上传文档即可基于文档内容检索问答',
  keywords: ['AI聊天', 'RAG', '知识库问答', '文档检索', '人工智能', '智能助手', 'Next.js', 'React'],
  authors: [{ name: 'AI Chat Team' }],
  creator: 'AI Chat Team',
  publisher: 'AI Chat',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://chat.erishen.cn',
    title: 'AI Chat - 智能聊天与 RAG 知识库',
    description: 'Next.js 15 + Vercel AI SDK 构建，支持多轮对话、流式响应与 RAG 文档知识库问答',
    siteName: 'AI Chat',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Chat - 智能聊天与 RAG 知识库',
    description: 'Next.js 15 + Vercel AI SDK 构建，支持多轮对话、流式响应与 RAG 文档知识库问答',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        <ThemeProvider defaultTheme="system">
          <ErrorBoundary>
            <div className="min-h-screen gradient-bg">{children}</div>
          </ErrorBoundary>
        </ThemeProvider>
      </body>
    </html>
  )
}
