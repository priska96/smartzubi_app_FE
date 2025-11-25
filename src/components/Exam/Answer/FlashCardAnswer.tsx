import { FormGroup, Container, Button } from '@mui/material';
import { cn } from '@/themes/utils';
import { AnswerContentProps } from './types';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export function FlashCardAnswer({
    currentQuestion,
    answers,
    handleChange,
    disabled,
    result,
}: AnswerContentProps) {
    const { t, i18n } = useTranslation();
    const language = i18n.language;
    const [showAnswer, setShowAnswer] = useState(false);

    const defaultStyle =
        'w-full border border-zinc-400 bg-zinc-100 rounded-lg py-4 pl-2 pr-7 !m-0';
    const selectedStyle = 'border-sky-500 bg-sky-100';

    return (
        <Container className="!flex flex-1" sx={{ my: 3 }}>
            {!showAnswer ? (
                <Button
                    variant="contained"
                    className="!text-white"
                    disabled={disabled}
                    onClick={() => setShowAnswer(true)}
                >
                    {t('exams.exam.show_answer')}
                </Button>
            ) : (
                <FormGroup className="flex container flex-col gap-y-2">
                    {currentQuestion.answers
                        .filter((a) => a.correct)
                        .map((answer, idx) => {
                            let isChecked =
                                (answers[currentQuestion.id] &&
                                    (
                                        answers[currentQuestion.id] as number[]
                                    ).includes(answer.id)) ||
                                false;
                            if (result) {
                                if (
                                    result.selected_answer_ids.includes(
                                        answer.id
                                    )
                                ) {
                                    isChecked = true;
                                }
                            }
                            return (
                                <div className="relative" key={idx}>
                                    <div
                                        key={idx}
                                        className={cn(
                                            defaultStyle,
                                            isChecked ? selectedStyle : ''
                                        )}
                                    >
                                        <span className="font-bold">
                                            {language === 'de'
                                                ? answer.answer
                                                : answer.answerVN}
                                        </span>
                                    </div>
                                    <Container className="flex justify-center mt-4">
                                        <Button
                                            variant="contained"
                                            className="!text-white"
                                            disabled={disabled}
                                            onClick={() =>
                                                handleChange(
                                                    currentQuestion,
                                                    -1
                                                )
                                            }
                                        >
                                            {t('exams.exam.didnt_know_answer')}
                                        </Button>
                                        <Button
                                            variant="contained"
                                            className="!text-white"
                                            disabled={disabled}
                                            onClick={() =>
                                                handleChange(
                                                    currentQuestion,
                                                    answer.id
                                                )
                                            }
                                        >
                                            {t('exams.exam.know_answer')}
                                        </Button>
                                    </Container>
                                </div>
                            );
                        })}
                </FormGroup>
            )}
        </Container>
    );
}
