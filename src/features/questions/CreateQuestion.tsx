import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useCreateQuestion } from "./hooks";
import { Button, Input, Label } from "../../components/ui/form-elements";

const questionSchema = z.object({
  title: z.string().min(10, "Title must be at least 10 characters").max(150),
  body: z.string().min(30, "Body must be at least 30 characters"),
  tags: z
    .string()
    .min(1, "At least one tag is required")
    .transform((str) =>
      str
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    ),
});

const CreateQuestion: React.FC = () => {
  const navigate = useNavigate();
  const { mutate: createQuestion, isPending: isLoading } = useCreateQuestion();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(questionSchema),
  });

  const onSubmit = (data: any) => {
    createQuestion(data, {
      onSuccess: () => navigate("/"),
    });
  };

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          Ask a public question
        </h1>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h2 className="font-semibold text-slate-900 mb-2">
            Writing a good question
          </h2>
          <p className="text-sm text-slate-700 mb-3">
            You're ready to ask a programming-related question and this form
            will help guide you through the process.
          </p>
          <p className="text-sm text-slate-700">
            Looking to ask a non-programming question? See the topics here to
            find a relevant site.
          </p>
          <div className="mt-3 space-y-1">
            <div className="text-sm text-slate-700">
              <strong>Steps:</strong>
            </div>
            <ul className="text-sm text-slate-700 space-y-1 ml-4">
              <li>• Summarize your problem in a one-line title</li>
              <li>• Describe your problem in more detail</li>
              <li>• Add tags to help people find your question</li>
            </ul>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Title */}
        <div className="bg-white border border-slate-300 rounded-lg p-5">
          <Label
            htmlFor="title"
            className="text-base font-semibold text-slate-900 mb-1 block"
          >
            Title
          </Label>
          <p className="text-sm text-slate-600 mb-3">
            Be specific and imagine you're asking a question to another person.
          </p>
          <Input
            id="title"
            placeholder="e.g. Is there an R function for finding the index of an element in a vector?"
            {...register("title")}
            className={`${errors.title ? "border-red-500 focus:ring-red-500" : ""}`}
          />
          {errors.title && (
            <p className="text-red-600 text-sm mt-2">
              {errors.title.message as string}
            </p>
          )}
        </div>

        {/* Body */}
        <div className="bg-white border border-slate-300 rounded-lg p-5">
          <Label
            htmlFor="body"
            className="text-base font-semibold text-slate-900 mb-1 block"
          >
            What are the details of your problem?
          </Label>
          <p className="text-sm text-slate-600 mb-3">
            Introduce the problem and expand on what you put in the title.
            Minimum 30 characters.
          </p>
          <textarea
            id="body"
            className={`w-full min-h-[200px] p-3 rounded-md border ${
              errors.body
                ? "border-red-500 focus:ring-2 focus:ring-red-500"
                : "border-slate-300 focus:ring-2 focus:ring-orange-500"
            } bg-white text-sm focus:outline-none`}
            placeholder="Include all the information someone would need to answer your question..."
            {...register("body")}
          />
          {errors.body && (
            <p className="text-red-600 text-sm mt-2">
              {errors.body.message as string}
            </p>
          )}
        </div>

        {/* Tags */}
        <div className="bg-white border border-slate-300 rounded-lg p-5">
          <Label
            htmlFor="tags"
            className="text-base font-semibold text-slate-900 mb-1 block"
          >
            Tags
          </Label>
          <p className="text-sm text-slate-600 mb-3">
            Add up to 5 tags to describe what your question is about. Separate
            with commas.
          </p>
          <Input
            id="tags"
            placeholder="e.g. javascript, react, typescript"
            {...register("tags")}
            className={`${errors.tags ? "border-red-500 focus:ring-red-500" : ""}`}
          />
          {errors.tags && (
            <p className="text-red-600 text-sm mt-2">
              {errors.tags.message as string}
            </p>
          )}
          <p className="text-xs text-slate-500 mt-2">
            Press comma or enter to add tags
          </p>
        </div>

        {/* Submit */}
        <div className="flex gap-3 pt-2">
          <Button
            type="submit"
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6"
            disabled={isLoading}
          >
            {isLoading ? "Posting..." : "Post your question"}
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate("/")}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateQuestion;
