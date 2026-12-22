import { useMemo } from "react"
import { usePaymentsStore } from "../store"
import PaymentItem from "../components/PaymentItem"
import {PaymentForm} from "../components/PaymentForm"
import { formatMoney } from "../format"

export function PaymentsPage() {
    const items = usePaymentsStore((s) => s.items)

    const { total, paid, sorted } = useMemo(() => {
        const total = items.reduce((sum, p) => sum + p.amount, 0)
        const paid = items
            .filter((p) => p.paid)
            .reduce((sum, p) => sum + p.amount, 0)

        const sorted = [...items].sort(
            (a, b) =>
                Number(a.paid) - Number(b.paid) ||
                a.due.localeCompare(b.due),
        )

        return { total, paid, sorted }
    }, [items])

    return (
        <div className="page">
            <PaymentForm />

            <div className="stats">
                <div>Всего: {formatMoney(total)}</div>
                <div>Оплачено: {formatMoney(paid)}</div>
                <div>Осталось: {formatMoney(total - paid)}</div>
            </div>

            <ul className="list">
                {sorted.map((p) => (
                    <PaymentItem key={p.id} payment={p} />
                ))}
            </ul>
        </div>
    )
}

export default PaymentsPage