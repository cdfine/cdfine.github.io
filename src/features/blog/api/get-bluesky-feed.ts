import { queryOptions, useQuery } from '@tanstack/react-query'
import {
  fetchProfileFeed,
  type ProfileFeedData,
} from 'bluesky-profile-feed-embed/core'

import { bluesky } from '@/config/bluesky'

import { renderFeedHtml } from '../utils/render-feed-html'

const maxPosts = 5

// The public API has generous but unpublished limits, so poll it sparingly:
// https://bsky.network/docs/rate-limits/
const refreshInterval = 1000 * 60 * 5

type FeedItem = ProfileFeedData['feed'][number]

const isPinned = ({ reason }: FeedItem) =>
  reason?.$type === 'app.bsky.feed.defs#reasonPin'

const isRepost = ({ reason }: FeedItem) =>
  reason?.$type === 'app.bsky.feed.defs#reasonRepost'

export const getBlueskyFeed = async (
  signal?: AbortSignal,
): Promise<ProfileFeedData> => {
  const data = await fetchProfileFeed({
    actor: bluesky.handle,
    includePins: true,
    signal,
  })
  const posts = data.feed.filter(
    (item) => isPinned(item) || (!isRepost(item) && !item.reply),
  )

  return { ...data, feed: posts.slice(0, maxPosts) }
}

export const getBlueskyFeedQueryOptions = () =>
  queryOptions({
    queryKey: ['bluesky-feed', bluesky.handle],
    queryFn: ({ signal }) => getBlueskyFeed(signal),
    staleTime: refreshInterval,
    gcTime: refreshInterval * 6,
    refetchInterval: refreshInterval,
  })

export const useBlueskyFeed = () =>
  useQuery({ ...getBlueskyFeedQueryOptions(), select: renderFeedHtml })
