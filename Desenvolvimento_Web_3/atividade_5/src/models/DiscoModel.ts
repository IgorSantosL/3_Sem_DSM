import { Schema, model, Document } from 'mongoose';

interface IDisco extends Document {
  título: string;
  artista: string;
  ano: number;
  gênero: string;
  formato: 'Vinil' | 'CD'; 
  preço: number;
}

// Schema do Mongoose (Validação do MongoDB)
const DiscoSchema = new Schema<IDisco>({
  título: { type: String, required: true },
  artista: { type: String, required: true },
  ano: { type: Number, required: true },
  gênero: { type: String, required: true },
  formato: { type: String, enum: ['Vinil', 'CD'], required: true },
  preço: { type: Number, required: true }
});


export default model<IDisco>('Disco', DiscoSchema, 'discos');