import { createApi } from '@reduxjs/toolkit/query/react'
import type { BaseQueryFn } from '@reduxjs/toolkit/query'
import { SITE } from '@/lib/config'
import { RpcError, rpc } from '@/lib/supabase'
import type { EnquiryArgs, ListingsArgs, ListingsResponse, LocalityRow, Property } from '@/lib/types'

type RpcArg = { fn: string; body?: unknown }
type RpcErr = { status: number; code?: string; message: string }

/** RTK Query base query: every call is a Supabase database function (RPC) */
const rpcBaseQuery: BaseQueryFn<RpcArg, unknown, RpcErr> = async ({ fn, body }, { signal }) => {
  try {
    return { data: await rpc(fn, body ?? {}, undefined, signal) }
  } catch (e) {
    if (e instanceof RpcError) return { error: { status: e.status, code: e.code, message: e.message } }
    if ((e as Error)?.name === 'AbortError') return { error: { status: 0, message: 'Cancelled' } }
    return { error: { status: 0, message: 'No internet connection. Please try again.' } }
  }
}

export const api = createApi({
  reducerPath: 'api',
  baseQuery: rpcBaseQuery,
  keepUnusedDataFor: 300,
  endpoints: (b) => ({
    /** one page of live properties. Filters + limit + offset are all in the argument. */
    getListings: b.query<ListingsResponse, ListingsArgs>({
      query: (args) => ({ fn: 'api_public_listings', body: args }),
    }),
    getLocalities: b.query<LocalityRow[], { city?: string } | void>({
      query: (a) => ({ fn: 'api_public_localities', body: a ?? {} }),
    }),
    getListing: b.query<Property, number>({
      query: (id) => ({ fn: 'api_public_listing', body: { id } }),
    }),
    /** tenant enquiry -> becomes a lead in the owner's KirayaSaathi app */
    sendEnquiry: b.mutation<{ ok: boolean; leads: number }, EnquiryArgs>({
      query: (a) => ({ fn: 'api_public_enquiry', body: { ...a, site: SITE.enquirySite } }),
    }),
  }),
})

export const { useGetListingsQuery, useGetLocalitiesQuery, useGetListingQuery, useSendEnquiryMutation } = api
