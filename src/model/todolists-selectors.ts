import {RootState} from "../app/store.ts";
import {Todolist} from "../app/App.tsx";

export const selecTodolists = (state: RootState) : Todolist[]   => state.todolists