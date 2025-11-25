import { Container } from '@mui/material';
import { TypeEnum } from '@/app/api/models';
import { MultipleChoiceAnswer } from './MultipleChoiceAnswer';
import OrderingAnswer from './OrderingAnswer';
import CalculationAnswer from './CalculationAnswer';
import { AnswerContentProps } from './types';
import { FlashCardAnswer } from './FlashCardAnswer';

export default function AnswerContent({
    currentQuestion,
    answers,
    handleChange,
    result,
    disabled,
}: AnswerContentProps) {
    // console.log(answers);
    return (
        <Container className="flex">
            {currentQuestion.type === TypeEnum.flash_card && (
                <MultipleChoiceAnswer
                    currentQuestion={currentQuestion}
                    answers={answers}
                    handleChange={handleChange}
                    result={result}
                    disabled={disabled}
                />
            )}
            {currentQuestion.type === TypeEnum.ordering && (
                <OrderingAnswer
                    currentQuestion={currentQuestion}
                    answers={answers}
                    handleChange={handleChange}
                    result={result}
                    disabled={disabled}
                />
            )}
            {currentQuestion.type === TypeEnum.calculation && (
                <CalculationAnswer
                    currentQuestion={currentQuestion}
                    answers={answers}
                    handleChange={handleChange}
                    result={result}
                    disabled={disabled}
                />
            )}
            {currentQuestion.type === TypeEnum.multiple_choice && (
                <FlashCardAnswer
                    currentQuestion={currentQuestion}
                    answers={answers}
                    handleChange={handleChange}
                    result={result}
                    disabled={disabled}
                />
            )}
        </Container>
    );
}
