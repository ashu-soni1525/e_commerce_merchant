let audio = null
let isUnlocked = false

export const unlockNotificationSound = () => {
  if (isUnlocked) return

  audio = new Audio(`${process.env.PUBLIC_URL}/sounds/notification.mp3`)
  audio.muted = true

  audio
    .play()
    .then(() => {
      audio.pause()
      audio.currentTime = 0
      audio.muted = false
      isUnlocked = true
      console.log('🔊 Notification sound unlocked')
    })
    .catch(() => {
      // still blocked – wait for another interaction
    })
}

export const playNotificationSound = () => {
  if (!audio || !isUnlocked) return

  audio.currentTime = 0
  audio.play().catch(() => {
    // ignore silently
  })
}
