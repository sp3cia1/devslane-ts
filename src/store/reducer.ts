import type { Action } from "@reduxjs/toolkit";
import { initialState, type MoodState } from ".";

export default function moodReducer(state: MoodState = initialState, action:Action): MoodState {
    switch(action.type){
      case "INCREMENT_HAPPY":
        return { ...state, happyCount: state.happyCount + 1 };
      case "INCREMENT_SAD":
        return { ...state, sadCount: state.sadCount + 1 };
      default:
        return state;
    }
}