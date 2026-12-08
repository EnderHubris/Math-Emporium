import { LaTeX, Mafs, Text } from "mafs";

type DisplayProps = {
    title: string,
    expr: string,
    description: string,
};
export default function ExpressionDisplay({title, expr, description} : DisplayProps) {
    return (
        <>
            <div className="mx-auto clearfix" style={{ maxWidth: 800 }}>
                <div
                    style={{
                        float: "left",
                        width: 500,
                        height: 150,
                        marginRight: 16,
                        marginBottom: 8,
                    }}
                >
                    <Mafs height={200} viewBox={{ x: [-3, 3], y: [-1.5, 1.5] }} zoom={false} pan={false}>
                        <Text x={0} y={1.4} attach="s" size={20}>
                            {title}
                        </Text>

                        <LaTeX at={[0, 0]} tex={expr} />
                    </Mafs>
                </div>

                <p>
                    {description}
                </p>
            </div>
        </>
    );
}