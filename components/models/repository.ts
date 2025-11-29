// Model: Estructura de datos para repositorios
export interface Repository {
  id: number
  name: string
  description: string
  subject: string
  owner: string
  ownerId: string
  materialCount: number
  memberCount: number
  createdAt: string
  updatedAt: string
  tags: string[]
  isPublic: boolean
  accessLevel: "owner" | "collaborator" | "viewer" | "none"
}

export interface CreateRepositoryDTO {
  name: string
  description: string
  subject: string
  tags?: string[]
  isPublic?: boolean
}

export interface RepositoryFilters {
  search?: string
  subject?: string
  semester?: string
  sortBy?: "popularity" | "createdAt" | "materials"
}
