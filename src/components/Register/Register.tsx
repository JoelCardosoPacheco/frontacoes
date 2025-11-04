import { useState } from 'react';
import type { Register } from '../../interfaces/Register';
import { cadastroAPI } from '../../services/MercadoFacilAPI';
import "./Register.css"

const cadastro = () => {
  const [formData, setFormData] = useState<Register>({
    name: '',
    email: '',
    password: '',
    role: '',
    addresses: [
      {
        street: '',
        number: '',
        complement: '',
        district: '',
        city: '',
        state: '',
        country: '',
        zipCode: '',
        neighborhood: ''
      }
    ]
  });

  const handleCadastro = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleEdereco = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      addresses: [{ ...formData.addresses[0], [name]: value }],
    });
  };

  const handleSubmit = async (event: any) => {
    event.preventDefault();

    try {
      const response = await cadastroAPI(formData);
      if (response.status >= 200 || response.status <= 300) {
        alert('Registro realizado com sucesso!');
      }
    } catch (error: any) {
      console.error('Erro ao registrar: ', error.message);
      alert('Erro ao realizar registro');
    }
  };

  return (
    <div className="container-cadastro">
      <form className="form-cadastro" onSubmit={handleSubmit}>
        <h3>Mercado Fácil - Registro</h3>
        <div className="dados">
          <input name="name" placeholder="Nome" value={formData.name} onChange={handleCadastro} />
          <input name="email" placeholder="E-mail" value={formData.email} onChange={handleCadastro} />
          <input type="password" name="password" placeholder="Senha" value={formData.password} onChange={handleCadastro} />
          <input name="role" placeholder="Função" value={formData.role} onChange={handleCadastro} />
        </div>
        <div className="dados">
          <h4>Endereço</h4>
          <input name="street" placeholder="Rua" onChange={handleEdereco} />
          <input name="number" placeholder="Número" onChange={handleEdereco} />
          <input name="complement" placeholder="Complemento" onChange={handleEdereco} />
          <input name="district" placeholder="Distrito" onChange={handleEdereco} />
          <input name="city" placeholder="Cidade" onChange={handleEdereco} />
          <input name="state" placeholder="Estado" onChange={handleEdereco} />
          <input name="country" placeholder="País" onChange={handleEdereco} />
          <input name="zipCode" placeholder="CEP" onChange={handleEdereco} />
          <input name="neighborhood" placeholder="Bairro" onChange={handleEdereco} />
        </div>

        <button type="submit" className="submit-button">Registrar</button>
      </form>
    </div>
  );
};

export default cadastro;