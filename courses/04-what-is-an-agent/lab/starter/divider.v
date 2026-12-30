// Clock divider: a counter that counts the rising edges of clk.
module divider (
    input  wire clk,
    input  wire reset,
    output wire slow_clk
);
    parameter WIDTH = 4;

    reg [WIDTH-1:0] count;

    always @(posedge clk) begin
        if (reset)
            count <= 0;
        else
            count <= count + 1;
    end

    // The last bit of the counter is the divided clock.
    assign slow_clk = count[WIDTH-1];
endmodule
