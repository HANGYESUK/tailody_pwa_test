import { SERVICE_TERM } from '@/constants/TERM'

interface TermPageProps {
  type: 'terms' | 'privacy' | 'marketing' | null
}

const TERM_CONFIG = {
  terms: {
    title: '서비스 이용약관',
    content: SERVICE_TERM,
  },
  privacy: {
    title: '개인정보 수집 및 이용 동의',
    content: '개인정보 수집 및 이용 동의 내용',
  },
  marketing: {
    title: '마케팅 정보 수신 동의',
    content: '마케팅 정보 수신 동의 내용',
  },
} as const

export default function TermPage({ type }: TermPageProps) {
  if (!type) return null

  const { title, content } = TERM_CONFIG[type]

  return (
    <article className="inline-flex flex-col items-start justify-start gap-6">
      <h1 className="self-stretch text-2xl font-bold">{title}</h1>
      <main className="self-stretch whitespace-pre-wrap text-sm font-medium">
        {content}
      </main>
    </article>
  )
}
