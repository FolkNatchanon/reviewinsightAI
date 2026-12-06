export function downloadExcelFile(
    buffer: ArrayBuffer | Uint8Array,
    fileName: string
): void {

    const bytes = new Uint8Array(buffer);

    const blob = new Blob(
        [bytes],
        {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = fileName;

    document.body.appendChild(link);

    link.click();

    link.remove();

    window.setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);

}