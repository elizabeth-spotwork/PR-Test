import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const addTodo = (text: string) => {
  fireEvent.change(screen.getByLabelText('New todo'), { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: 'Add' }));
};

describe('App', () => {
  it('adds a todo and clears the input', () => {
    render(<App />);
    addTodo('Buy milk');

    expect(screen.getByRole('listitem').textContent).toBe('Buy milk');
    expect(screen.getByLabelText<HTMLInputElement>('New todo').value).toBe('');
  });

  it('ignores a blank todo', () => {
    render(<App />);
    addTodo('   ');

    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  it('toggles a todo', () => {
    render(<App />);
    addTodo('Buy milk');
    const checkbox = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Buy milk' });

    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(true);

    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(false);
  });
});
