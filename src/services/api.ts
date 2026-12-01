import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import type { ApiError, Member } from './apiTypes';
import { supabase } from '../utils/supabase';

export const shitheadApi = createApi({
  reducerPath: 'shitheadApi',
  baseQuery: fakeBaseQuery<ApiError>(),
  endpoints: (builder) => ({
    getMembers: builder.query<Member[], void>({
      async queryFn(_, { signal }) {
        try {
          const { data, error } = await supabase
            .from('members')
            .select('*')
            .abortSignal(signal);

          if (error) {
            return {
              error: {
                message: error.message,
                code: error.code,
              },
            };
          }
          return { data };
        } catch (error) {
          return {
            error: {
              message:
                error instanceof Error
                  ? error.message
                  : 'Could not load members',
            },
          };
        }
      },
    }),
  }),
});

export const { useGetMembersQuery } = shitheadApi;
