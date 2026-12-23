/* All courses in the app. To add one: create a folder like ctal-tm with the same kind of course object and list it here.
   Progress is stored per course id, so never change an id that has been used. */
import { buildCourse } from "./build";
import ctalTm from "./ctal-tm";
import ctfl from "./ctfl";
import ctGenai from "./ct-genai";

export const COURSES = [ctfl, ctalTm, ctGenai].map(buildCourse);
