import {RootState} from "../app/store.ts";
import {TasksState} from "../app/App.tsx";

export const selecTasks = (state: RootState) : TasksState   => state.tasks