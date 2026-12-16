# Check invoice references across two PDF pages

An invoice and its payment terms arrive together. Both pages should carry the same invoice number. Counting two hits in the file can miss a duplicated number on page one and a missing reference on page two.

![Both packets have two hits for INV-2041. One on each page gives match. Both on page one give review.](./page-check.png)

The diagram shows abbreviated pages. The packet on the right is a hypothetical error.

## Run the example

1. Download [invoice-page-check.json](./invoice-page-check.json). In a new n8n workflow choose **Import from File** and select the JSON.
2. Open **Find invoice references**. The HTTP Request node sends a [fictional two-page PDF URL](https://pdfops.dev/n8n/sample-invoice.pdf) and a search pattern to the hosted [PDFops text search API](https://pdfops.dev/docs/find-text#pdf-url). No credentials or community nodes are needed for this sample within the anonymous limit.
3. Click **Execute workflow**. In the HTTP output, expand each entry in `hits` to see its page and matched text. Open **Compare the two pages** to see the result.

```json
{"status":"match","reference":"INV-2041","pages":[1,2]}
```

## Reproduce a false positive

Open the HTTP node's output in JSON view. Pin the data, edit the second hit's `page` from `2` to `1`, and save. Run the comparison again with that pinned data. Both values still say `INV-2041` and the count is still two. The output should now be:

```json
{"status":"review","reason":"Expected one invoice reference on each page"}
```

Restore page two and change its text to `INV-2099` to test a mismatch. Unpin the output when finished. Pin only the fictional example.

## Adapt the check

- The sample uses a manual trigger, an HTTP Request node and a JavaScript Code node. It was tested on n8n 2.39.7. It runs once per packet and has no scheduled trigger, payment action or email step.
- The expected format is uppercase `INV-` and four digits. The search finds whole words with one or more digits so the comparison can flag unexpected lengths. Change both the search and the comparison for another format. Check the expected page count for your own layout.
- Missing text, incomplete searches, unexpected page counts and ambiguous hits go to `review`. A network error or non-success HTTP status stops the run. Handle those errors separately before automating any downstream step.
- The check reads searchable text. A match does not establish that a supplier, bank details or amount is correct. Never use it to authorize payment.

## Data and limits

The sample sends one public URL to PDFops per live run. PDFops fetches the PDF and returns matching lines and coordinates. The anonymous allowance is shared across callers on the same public IP (100 units per month). This small sample uses one unit per successful search. n8n can retain node inputs and outputs in its execution history. Keep private invoices, signed URLs and credentials out of the example.

Contributed by PDFops, the operator of the hosted search endpoint.
