# EPN Design System

Paleta cromática institucional de la Escuela Politécnica Nacional del Ecuador.

## Colores

| Denominación | Color | Código |
|---|---|---|
| Azul oscuro (ciencia) | Azul | `#1A2F6E` |
| Rojo (triunfo) | Rojo | `#C41E3A` |
| Dorado (nobleza) | Dorado | `#C9A84C` |

## Variables CSS

```css
:root {
  --epn-blue: #1A2F6E;
  --epn-red: #C41E3A;
  --epn-gold: #C9A84C;
  --epn-blue-dark: #0F1F4A;
  --epn-blue-light: #2A4A9E;
  --epn-red-dark: #9E152A;
  --epn-red-light: #E04050;
  --epn-gold-light: #E0C66E;
  --epn-bg: #F4F5F7;
  --epn-white: #FFFFFF;
  --epn-text: #212529;
  --epn-text-muted: #6C757D;
  --epn-border: #DEE2E6;
  --epn-success: #28A745;
  --epn-error: #DC3545;
  --epn-radius: 8px;
  --epn-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
```

## Header

```css
.epn-header {
  background: linear-gradient(135deg, var(--epn-blue) 0%, var(--epn-blue-dark) 100%);
  color: var(--epn-white);
  padding: 1.5rem 2rem;
  box-shadow: var(--epn-shadow);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.epn-header h1 {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
}

.epn-header h1 span {
  color: var(--epn-gold);
}
```

## Formulario

```css
.epn-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.epn-form__group {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.epn-form__label {
  font-weight: 600;
  font-size: 0.875rem;
  color: var(--epn-text);
}
```

## Inputs

```css
.epn-input {
  padding: 0.625rem 0.875rem;
  border: 1px solid var(--epn-border);
  border-radius: var(--epn-radius);
  font-size: 0.9375rem;
  color: var(--epn-text);
  background: var(--epn-white);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  outline: none;
}

.epn-input:focus {
  border-color: var(--epn-blue);
  box-shadow: 0 0 0 3px rgba(26, 47, 110, 0.15);
}

.epn-input--error {
  border-color: var(--epn-error);
}

.epn-input--error:focus {
  box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.15);
}
```

## Botón principal

```css
.epn-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: var(--epn-radius);
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.15s ease;
}

.epn-btn--primary {
  background: linear-gradient(135deg, var(--epn-red) 0%, var(--epn-red-dark) 100%);
  color: var(--epn-white);
}

.epn-btn--primary:hover {
  background: linear-gradient(135deg, var(--epn-red-light) 0%, var(--epn-red) 100%);
  transform: translateY(-1px);
}

.epn-btn--primary:active {
  transform: translateY(0);
}
```

## Mensajes de éxito y error

```css
.epn-message {
  padding: 0.875rem 1.125rem;
  border-radius: var(--epn-radius);
  font-size: 0.875rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.epn-message--success {
  background: #D4EDDA;
  color: #155724;
  border: 1px solid #C3E6CB;
}

.epn-message--error {
  background: #F8D7DA;
  color: #721C24;
  border: 1px solid #F5C6CB;
}
```

## Layout en grid de 2 columnas

```css
.epn-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1.5rem;
}

.epn-card {
  background: var(--epn-white);
  border-radius: var(--epn-radius);
  box-shadow: var(--epn-shadow);
  padding: 1.5rem;
}

.epn-card__title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--epn-blue);
  margin: 0 0 1rem 0;
  padding-bottom: 0.75rem;
  border-bottom: 3px solid var(--epn-gold);
}

@media (max-width: 768px) {
  .epn-layout {
    grid-template-columns: 1fr;
  }
}
```
