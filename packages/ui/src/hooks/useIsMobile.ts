'use client'
import { useState, useEffect } from 'react'

type DeviceInfo = {
  isMobile: boolean
  isApple: boolean
}

export function useDevice() {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo | undefined>(
    undefined,
  )

  useEffect(() => {
    const checkDevice = () => {
      const userAgent = navigator.userAgent.toLowerCase()
      const platform = navigator.platform.toLowerCase()

      // 모바일 기기 체크
      const isMobile =
        /iphone|ipad|ipod|android|webos|blackberry|windows phone/i.test(
          userAgent,
        )

      // Safari 브라우저 체크
      const isSafari =
        /^((?!chrome|android).)*safari/i.test(userAgent) &&
        !/(chromium|edg|opera)/i.test(userAgent)

      // Apple 환경 체크 (iOS 기기 또는 Mac의 Safari 브라우저만)
      const isApple =
        /iphone|ipad|ipod/i.test(userAgent) ||
        (platform.startsWith('mac') && isSafari) ||
        (platform === 'macintel' && navigator.maxTouchPoints > 1)

      setDeviceInfo({
        isMobile,
        isApple,
      })
    }

    checkDevice()
  }, [])

  return deviceInfo
}

// 개별 훅으로도 사용 가능
export function useIsMobile() {
  const deviceInfo = useDevice()
  return deviceInfo?.isMobile
}

export function useIsApple() {
  const deviceInfo = useDevice()
  return deviceInfo?.isApple
}
