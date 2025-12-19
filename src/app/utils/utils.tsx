import toast from 'react-hot-toast'
import numberToFixed from './numberToFixed'

export const toastError = (error: any) => {
    if (typeof error?.response?.data?.message == 'string') toast.error(error?.response?.data?.message)
    else if (typeof error?.message == 'string') toast.error(error.message)
    else if (typeof error == 'string') toast.error(error)
    else toast.error('ERROR')
}

export const toastSuccess = (message: any) => {
    toast.success(message)
}





export const ReturnProfitLossElement = ({ currentValue, prevValue }: { currentValue: number, prevValue: number }) => {


    const finalResult = numberToFixed(prevValue - currentValue);
    if (finalResult >= 0) {
        return <span style={{ color: 'green' }}>{finalResult}</span>
    }
    return <span style={{ color: 'red' }}>{finalResult}</span>


}

export const ReturnChangeElement = ({ currentValue }: { currentValue: number }) => {


    const finalResult = numberToFixed(currentValue);
    if (finalResult >= 0) {
        return <span style={{ color: 'green' }}>{finalResult}</span>
    }
    return <span style={{ color: 'red' }}>{finalResult}</span>


}

