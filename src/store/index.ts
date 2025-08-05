import { configureStore, legacy_createStore } from "@reduxjs/toolkit"
import moodReducer from "./reducer"

export type MoodState = {
  happyCount: number,
  sadCount: number
}

export const initialState:MoodState = {
  happyCount: 0,
  sadCount: 0
}

export const store = configureStore({
  reducer: {
    mood: moodReducer  
  }
})

export type RootState = {
  mood: MoodState
}

// export const store = legacy_createStore(moodReducer)