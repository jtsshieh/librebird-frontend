import { makeStyles } from '@material-ui/core/styles';
import { theme } from './theme';

export const useFormStyles = makeStyles({ root: { '& .MuiTextField-root .MuiCheckbox-root': { margin: theme.spacing(2) } } });
