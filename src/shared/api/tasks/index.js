import {localAPI} from "@/shared/api/tasks/local.js";
import {serverAPI} from "@/shared/api/tasks/server.js";

const isLocal = true

export const tasksAPI = isLocal ? localAPI : serverAPI
