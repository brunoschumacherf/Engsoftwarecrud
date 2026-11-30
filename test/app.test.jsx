// @vitest-environment jsdom
import React from 'react';import {render,screen,fireEvent,cleanup} from '@testing-library/react';import {test,expect,afterEach} from 'vitest';import App from '../src/App.jsx';
afterEach(()=>{cleanup();localStorage.clear()});
test('cadastra e exibe cliente',()=>{render(<App/>);fireEvent.change(screen.getByLabelText('Nome'),{target:{value:'Ana'}});fireEvent.change(screen.getByLabelText('E-mail'),{target:{value:'ana@example.com'}});fireEvent.click(screen.getByText('Salvar cliente'));expect(screen.getByText('Ana')).toBeTruthy();});
