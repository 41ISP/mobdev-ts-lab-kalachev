import { useState } from "react"
import type { FormEvent } from "react"
import type { TCategory } from "../types"
import { CATEGORY_LABELS, CATEGORY_LIST } from "../categories"
import { usePaymentsStore } from "../store"
import { todayISO } from "../format"

export function PaymentForm() {
    const addPayment = usePaymentsStore((s) => s.addPayment)

    const [title, setTitle] = useState("")
    const [amount, setAmount] = useState("")
    const [due, setDue] = useState(todayISO())
    const [category, setCategory] = useState<TCategory>("video")
    const [error, setError] = useState("")

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const num = Number(amount.trim().replace(",", "."))

        if (title.trim() === "") {
            setError("Введите название")
            return
        }
        if (!Number.isFinite(num) || num <= 0) {
            setError("Введите корректную цену")
            return
        }
        if (due === "") {
            setError("Укажите дату")
            return
        }

        addPayment({ title: title.trim(), amount: num, due, category })

        setTitle("")
        setAmount("")
        setError("")
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Название"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <input
                type="text"
                placeholder="Цена"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />
            <input
                type="date"
                value={due}
                onChange={(e) => setDue(e.target.value)}
            />
            <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TCategory)}
            >
                {CATEGORY_LIST.map((c) => (
                    <option key={c} value={c}>
                        {CATEGORY_LABELS[c]}
                    </option>
                ))}
            </select>

            <button type="submit">Добавить</button>

            {error && <p className="error">{error}</p>}
        </form>
    )
}