import { useMemo } from "react"
import { Link } from "react-router-dom"
import type { TCategory } from "../types"
import { CATEGORY_LABELS, CATEGORY_LIST } from "../categories"
import { usePaymentsStore } from "../store"
import { formatMoney } from "../format"

interface Row {
    category: TCategory
    count: number
    paidCount: number
    total: number
    due: number
}

export function CategoriesPage() {
    const items = usePaymentsStore((s) => s.items)

    const rows = useMemo<Row[]>(() => {
        const map = Object.fromEntries(
            CATEGORY_LIST.map((c) => [
                c,
                { category: c, count: 0, paidCount: 0, total: 0, due: 0 },
            ]),
        ) as Record<TCategory, Row>

        for (const p of items) {
            const row = map[p.category]
            row.count += 1
            row.total += p.amount
            if (p.paid) {
                row.paidCount += 1
            } else {
                row.due += p.amount
            }
        }

        return CATEGORY_LIST.map((c) => map[c])
            .filter((r) => r.count > 0)
            .sort((a, b) => b.total - a.total)
    }, [items])

    if (rows.length === 0) {
        return (
            <p className="empty">
                Данных пока нет. <Link to="/">Добавить подписку</Link>
            </p>
        )
    }

    return (
        <div className="cats">
            {rows.map((r) => (
                <div key={r.category} className="cat">
                    <div className={`cat__head ${r.category}`}>
                        <span>{CATEGORY_LABELS[r.category]}</span>
                        <span>{formatMoney(r.total)}</span>
                    </div>
                    <div className="meter">
                        <div
                            style={{
                                width: `${((r.total - r.due) / r.total) * 100}%`,
                            }}
                        />
                    </div>
                    <div className="cat__info">
                        Платежей: {r.count}, оплачено: {r.paidCount},
                        осталось: {formatMoney(r.due)}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default CategoriesPage