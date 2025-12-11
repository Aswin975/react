import { configureStore } from "@reduxjs/toolkit";
// import cartReducer from "./cartSlice";
import storage from 'redux-persist/lib/storage';
import {persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER} from 'redux-persist'

// export const store = configureStore({
//   reducer: {
//     cart: cartReducer
//   },
// });
const persistConfig ={
  key: "root",
  storage,
}

const persistReducer = persistReducer(persistConfig)
export const store = configureStore({
  reducer: persistReducer,
  middleware: (getDefaultMiddleware)=>
    getDefaultMiddleware({
      serializableCheck: {
        ignoreActions: [FLUSH, REHYDRATE, PAUSE , PERSIST , PURGE, REGISTER],
      },
    }),
})

export const persistor = persistStore(store);