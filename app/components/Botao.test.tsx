import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Botao from './Botao';

describe('Meu primeiro teste', () => {
    it('deve mostrar a palavra Confirmar no botão', () => {
        // Desenha o botão virtualmente
        render(<Botao />);

        // Procura a palavra "Confirmar"
        const textoDoBotao = screen.getByText('Confirmar');

        // Verifica se ela existe no documento
        expect(textoDoBotao).toBeInTheDocument();
    });
});