import CheckboxIcon from '@/assets/images/icon-checkbox.svg';
import CheckboxMarkIcon from '@/assets/images/icon-checkbox-mark.svg';

interface AcceptTermsProps {
  texto: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const Checkbox = ({ texto, checked, onChange }: AcceptTermsProps) => {
  return (
    <div 
      className="flex items-center gap-3 cursor-pointer"
      onClick={() => onChange(!checked)}
    >
      <div className="flex-shrink-0">
        {checked ? (
          <CheckboxIcon className="w-6 h-6" />
        ) : (
          <CheckboxMarkIcon className="w-6 h-6" />
        )}
      </div>
      
      <span className="text-blue text-sm">
        {texto}
      </span>
    </div>
  );
};

export default Checkbox;