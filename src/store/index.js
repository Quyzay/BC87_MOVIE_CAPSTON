import { configureStore } from "@reduxjs/toolkit";
// import listMovieReducer from "./../pages/HomeTemplate/ListMoviePage/slice";
import listMovieReducer from "@/pages/HomeTemplate/ListMoviePage/slice";
import detailReducer from "./../pages/HomeTemplate/DetailPage/slice";
import authReducer from "./../pages/AdminTemplate/AuthPage/slice";
import addUserReducer from "./../pages/AdminTemplate/AddUserPage/slice";

export const store = configureStore({
  reducer: {
    listMovieReducer,
    detailReducer,
    authReducer,
    addUserReducer,
  },
});
