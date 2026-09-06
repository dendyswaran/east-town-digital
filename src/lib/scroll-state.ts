export type StoryChapter = 0 | 1 | 2

interface ScrollState {
  pageProgress: number
  storyProgress: number
  chapter: StoryChapter
  setPageProgress: (pageProgress: number) => void
  setStory: (storyProgress: number, chapter: StoryChapter) => void
  getState: () => ScrollState
}

const state: ScrollState = {
  pageProgress: 0,
  storyProgress: 0,
  chapter: 0,
  setPageProgress(pageProgress) {
    state.pageProgress = pageProgress
  },
  setStory(storyProgress, chapter) {
    state.storyProgress = storyProgress
    state.chapter = chapter
  },
  getState() {
    return state
  },
}

export const useScrollState = state
