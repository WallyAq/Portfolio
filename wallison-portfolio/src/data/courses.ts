export type Course = {
  id: string; name: string; institution: string
  status: 'Concluído' | 'Em andamento'
  date?: string; hours?: number; certificate?: string
}

// O perfil público do GitHub não informa cursos ou certificações.
// A seção aparece quando houver registros confirmados nesta lista.
export const courses: Course[] = []
