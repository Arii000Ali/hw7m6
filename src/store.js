import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { devtools, persist } from "zustand/middleware";
import axios from "axios";

const authStore = create(
  devtools(
    persist(
      immer((set) => ({
        token: null,

        authFunc: async (email, password) => {
          const { data } = await axios.post(
            "https://reqres.in/api/login",
            {
              email,
              password,
            },
            {
              headers: {
                "x-api-key": "reqres-free-v1",
              },
            }
          );

          set((state) => {
            state.token = data.token;
          });
        },
      })),
      {
        name: "auth-storage",
      }
    )
  )
);

export default authStore;
