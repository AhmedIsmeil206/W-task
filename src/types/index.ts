export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface LoadingState {
  loading: boolean;
  error: string | null;
}

export interface NavItem {
  label: string;
  path: string;
  icon?: string;
  active?: boolean;
}

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

export interface ErrorMessageProps {
  title?: string;
  message: string;
  onClose?: () => void;
}

export interface SearchBoxProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  onSuggestionSelection?: (suggest: any) => void;
  className?: string
}

export interface AutocompleteListProps {
  suggestions: any[]
  onSelect:(suggest:any)=> void
  loading?: boolean
  visible?: boolean
}