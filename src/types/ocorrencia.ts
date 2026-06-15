export type NivelRisco = "baixo" | "medio" | "alto";

export type Ocorrencia = {
  id: number;
  descricao: string;
  local: string;          
  risco: NivelRisco;
  data: string;           
  alturaGrama: string;  
  distancia: string;      
  previsaoCorte: string; 
  clima: string;          
  fotoUri?: string;       
};
