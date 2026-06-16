// Generouted, changes to this file will be overridden
/* eslint-disable */

import { components, hooks, utils } from '@generouted/react-router/client'

export type Path =
  | `/`
  | `/attempts`
  | `/attempts/:id`
  | `/attempts/:id/result`
  | `/attempts/:id/review`
  | `/login`
  | `/mock-tests`
  | `/mock-tests/:id`
  | `/posts`
  | `/posts/*`
  | `/posts/:slug`
  | `/posts/tags`
  | `/signup`

export type Params = {
  '/attempts/:id': { id: string }
  '/attempts/:id/result': { id: string }
  '/attempts/:id/review': { id: string }
  '/mock-tests/:id': { id: string }
  '/posts/*': { '*': string }
  '/posts/:slug': { slug: string }
}

export type ModalPath = `/infor` | `/modal`

export const { Link, Navigate } = components<Path, Params>()
export const { useModals, useNavigate, useParams } = hooks<Path, Params, ModalPath>()
export const { redirect } = utils<Path, Params>()
