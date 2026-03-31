export interface Bowl {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  tags?: string[];
}

export interface Event {
  id: string;
  title: string;
  description: string;
  time: string;
  image?: string;
  icon?: string;
  type: 'large' | 'medium' | 'small';
  bgColor?: string;
  textColor?: string;
}
