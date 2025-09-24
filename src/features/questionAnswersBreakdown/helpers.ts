import type { fetchAnswers } from '@/services/submissions'

function getChart(answers: Awaited<ReturnType<typeof fetchAnswers>> | null) {
    if (!answers || answers.length === 0) {
        return []
    }

    const uniqueOptions = answers[0].questions.options.map((o) => ({
        id: o.id,
        text: o.text,
        count: 0,
    }))

    const labels = uniqueOptions.map((o) => o.text)

    for (const option of uniqueOptions) {
        answers.forEach((answer) => {
            if (answer.option_id === option.id) {
                option.count++
            }
        })
    }

    const data = uniqueOptions.map((o) => o.count)

    return {
        labels,
        datasets: [
            {
                data,
            },
        ],
    }
}

function getBar(answers: Awaited<ReturnType<typeof fetchAnswers>> | null) {
    if (!answers || answers.length === 0) {
        return []
    }

    const uniqueOptions = answers[0].questions.options.map((o) => ({
        id: o.id,
        text: o.text,
        count: 0,
    }))

    for (const option of uniqueOptions) {
        answers.forEach((answer) => {
            if (answer.option_id === option.id) {
                option.count++
            }
        })
    }

    return {
        labels: ['Answer frequency'],
        datasets: uniqueOptions.map((o) => ({
            label: o.text,
            data: [o.count],
        })),
    }
}

export { getChart, getBar }
