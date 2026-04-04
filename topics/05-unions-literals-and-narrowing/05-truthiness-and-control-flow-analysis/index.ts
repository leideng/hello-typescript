type OptionalComment = string | null | undefined;

function printComment(comment: OptionalComment): void {
  if (!comment) {
    console.log("No comment yet.");
    return;
  }

  console.log("Comment length:", comment.length);
}

const responses: OptionalComment[] = ["Great work", null, undefined, ""];
responses.forEach(printComment);
