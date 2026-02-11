import { ButtonSalvarItem } from "../ButtonSalvarItem";
import { TextInput } from "../Text-input";
import "./todo-form.style.css";

export function ToDoForm({ onSubmit, defaultValue }) {
  return (
    <form action={onSubmit} className="form-dialog">
      <TextInput
        placeholder="Digite o item que deseja adicionar"
        required
        name="description"
        defaultValue={defaultValue}
      />
      <ButtonSalvarItem>Salvar item</ButtonSalvarItem>
    </form>
  );
}
