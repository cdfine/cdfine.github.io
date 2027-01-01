import {
  type ProfileFeedData,
  renderProfileFeed,
} from 'bluesky-profile-feed-embed/core'

const safeProtocols = ['http:', 'https:']

// The embed escapes post text but doesn't check where its links go, so a post
// could otherwise contain a javascript: link
export const renderFeedHtml = (data: ProfileFeedData) => {
  const { body } = new DOMParser().parseFromString(
    renderProfileFeed(data),
    'text/html',
  )

  for (const link of body.querySelectorAll('a')) {
    if (!safeProtocols.includes(link.protocol)) {
      link.removeAttribute('href')
    }
  }

  return body.innerHTML
}
